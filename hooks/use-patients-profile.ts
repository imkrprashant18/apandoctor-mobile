
import { PATIENTSSERVICES } from "@/config/patients";
import { PatientFormData } from "@/types/user";
import { useRouter } from "expo-router";
import { useToast } from "expo-toast";




const useUpdatePatientProfileHandler = () => {
        const toast = useToast();
        const router = useRouter();
        const { mutate: updateProfile, isPending } = PATIENTSSERVICES.useUpdatePatientsProfile();

        const handleUpdateProfile = (data: PatientFormData) => {
                updateProfile(data, {
                        onSuccess: (response: { message?: string }) => {
                                toast.show(response?.message ?? "Profile updated successfully");
                                router.push("/profile");
                        },
                        onError: (error: any) => {
                                console.log(error)
                                toast.show(error?.response?.message || "Faileds to update profile");
                        },
                });
        };

        return { handleUpdateProfile, isPending };
};

export default useUpdatePatientProfileHandler;
