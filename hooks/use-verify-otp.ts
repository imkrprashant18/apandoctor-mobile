import { USERAUTHAPI } from "@/config/auth";
import { VerifyOtpInput } from "@/types/user";
import { useRouter } from "expo-router";
import { useToast } from "expo-toast";

const useVerifyOtpHandler = (email: string) => {
        const router = useRouter();
        const { mutate: verifyOtp, isPending } = USERAUTHAPI.useUserVerifyOtp();
        const toast = useToast()
        const handleVerifyOtp = (otp: string) => {
                const payload: VerifyOtpInput = { email, otp };
                verifyOtp(payload, {
                        onSuccess: (response) => {
                                toast.show(response.message ?? "OTP verified successfully");
                                router.replace("/Login");
                        },
                });
        };

        return { handleVerifyOtp, isPending };
};

export default useVerifyOtpHandler;
