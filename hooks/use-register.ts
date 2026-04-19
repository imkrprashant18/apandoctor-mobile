import { USERAUTHAPI } from "@/config/auth";
import { RegisterInput } from "@/types/user";
import { useRouter } from "expo-router";
import { useToast } from "expo-toast";




const useRegisterHandler = () => {
        const toast = useToast()
        const { mutate: register, isPending } = USERAUTHAPI.useUserRegister();
        const router = useRouter();
        const handleRegister = (data: RegisterInput) => {
                register(data, {
                        onSuccess: (response) => {
                                toast.show(response?.message ?? "Registration successful");
                                router.push({ pathname: "/VerifyOtp", params: { email: data.email } });
                        },
                });
        };



        return { handleRegister, isPending, };

};

export default useRegisterHandler;