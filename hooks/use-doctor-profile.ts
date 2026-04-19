import { DOCTORSSERVICES } from "@/config/doctors";
import { DoctorFormData } from "@/types/user";
import { useToast } from "expo-toast";

const useUpdateDoctorProfileHandler = () => {
        const toast = useToast();
        const { mutate: updateProfile, isPending } = DOCTORSSERVICES.useUpdateDoctorProfile();

        const handleUpdateProfile = (data: DoctorFormData) => {
                updateProfile(data, {
                        onSuccess: (response: { message?: string }) => {
                                toast.show(response?.message ?? "Profile updated successfully");
                        },
                        onError: (error: any) => {
                                toast.show(error?.response?.message || "Failed to update profile");
                        },
                });
        };

        return { handleUpdateProfile, isPending };
};

export default useUpdateDoctorProfileHandler;
