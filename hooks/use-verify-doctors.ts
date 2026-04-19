import ADMINSERVICES from "@/config/admin";
import { useToast } from "expo-toast";

type Status = "VERIFIED" | "REJECTED";

interface VerifyCallbacks {
        onSuccess?: (data: any) => void;
        onError?: (error: any) => void;
        onSettled?: () => void;
}

const useVerifyDoctorHandlers = () => {
        const { mutate: verifyDoctor, isPending } =
                ADMINSERVICES.useVerifyDoctor();

        const toast = useToast();

        const handleVerifyDoctor = (
                userId: string,
                status: Status,
                callbacks?: VerifyCallbacks
        ) => {
                verifyDoctor(
                        { userId, status },
                        {
                                onSuccess: (response) => {
                                        toast.show(
                                                response?.message ?? "Doctor status updated successfully"
                                        );

                                        callbacks?.onSuccess?.(response);
                                },

                                onError: (error: any) => {
                                        toast.show(
                                                error?.response?.data?.message ?? "Something went wrong"
                                        );

                                        callbacks?.onError?.(error);
                                },

                                onSettled: () => {
                                        callbacks?.onSettled?.();
                                },
                        }
                );
        };

        return { handleVerifyDoctor, isPending };
};

export default useVerifyDoctorHandlers;