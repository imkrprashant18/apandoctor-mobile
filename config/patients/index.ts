import { PatientFormData } from "@/types/user";
import API_ENDPOINTS from "@/utils/endPoints";
import { useMutation } from "@tanstack/react-query";
import API from "../request";


const patientsKeys = {
        all: ["patients"] as const,
        updatePatientsProfile: () => [...patientsKeys.all, "update-profile"] as const,
} as const;



const patientsAPI = {
        updateProfile: async (data: PatientFormData) => {
                const formData = new FormData();
                formData.append("phone", data.phone);
                formData.append("gender", data.gender);
                formData.append("address", data.address);
                formData.append("dob", data.dob);
                if (data.userId) formData.append("userId", data.userId);
                if (data.avatar) {
                        const filename = data.avatar.split("/").pop() ?? "avatar.jpg";
                        const ext = filename.split(".").pop()?.toLowerCase() ?? "jpg";
                        const mimeType = ext === "png" ? "image/png" : "image/jpeg";
                        formData.append("avatar", { uri: data.avatar, name: filename, type: mimeType } as any);
                }
                const { data: response } = await API.patch(
                        API_ENDPOINTS.PATIENTS.UPDATE_PROFILE,
                        formData,
                        { requiresAuth: true, headers: { "Content-Type": "multipart/form-data" } },
                );
                return response;
        },
} as const;

const useUpdatePatientsProfile = () => {
        return useMutation({
                mutationFn: patientsAPI.updateProfile,
                meta: { errorMessage: "Failed to update profile" },
        });
}

export const PATIENTSSERVICES = {
        useUpdatePatientsProfile
}