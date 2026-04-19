import { USERAUTHAPI } from "@/config/auth";
import { RegisterInput } from "@/types/user";
import { saveAccessToken, saveRefreshToken } from "@/utils/storage";
import { useRouter } from "expo-router";
import { useToast } from "expo-toast";


const useLoginHandler = () => {
        const router = useRouter();

        const { mutate: login, isPending } = USERAUTHAPI.useUserLogin();
        const toast = useToast()
        const handleLogin = (data: RegisterInput) => {
                login(data, {
                        onSuccess: (response) => {
                                const accessToken = response?.accessToken;
                                const user = response?.user;
                                if (!accessToken || !user) {
                                        return;
                                }
                                toast.show(response?.message ?? "Login successful"
                                );
                                saveAccessToken(accessToken);
                                saveRefreshToken(response?.refreshToken ?? "");
                                router.push("/home");

                        },
                });
        };



        return { handleLogin, isPending, };
};

export { useLoginHandler };
