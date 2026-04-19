import { DoctorFormData } from "@/types/user";
import API_ENDPOINTS from "@/utils/endPoints";
import { useMutation, useQuery } from "@tanstack/react-query";
import API from "../request";

export interface ScheduleInput {
        startTime: string;
        endTime: string;
}

const doctorsAPI = {
        updateProfile: async (data: DoctorFormData) => {
                const formData = new FormData();

                formData.append("phone", data.phone);
                formData.append("gender", data.gender);
                formData.append("address", data.address);
                formData.append("dob", data.dob);
                formData.append("specialty", data.specialty);
                formData.append("experience", String(data.experience));
                formData.append("opdFee", String(data.opdFee));
                formData.append("description", data.description);

                if (data.userId) {
                        formData.append("userId", data.userId);
                }
                if (data.avatar) {
                        const filename = data.avatar.split("/").pop() ?? "avatar.jpg";
                        const ext = filename.split(".").pop()?.toLowerCase();

                        const mimeType =
                                ext === "png"
                                        ? "image/png"
                                        : ext === "jpg" || ext === "jpeg"
                                                ? "image/jpeg"
                                                : "image/jpeg";

                        formData.append("avatar", {
                                uri: data.avatar,
                                name: filename,
                                type: mimeType,
                        } as any);
                }

                if (data.credentialUrl) {
                        const filename = data.credentialUrl.split("/").pop() ?? "credential.jpg";
                        const ext = filename.split(".").pop()?.toLowerCase();

                        const allowedExt = ["png", "jpg", "jpeg"];
                        if (!ext || !allowedExt.includes(ext)) {
                                throw new Error("Only PNG, JPG, JPEG images are allowed");
                        }

                        const mimeType =
                                ext === "png"
                                        ? "image/png"
                                        : ext === "jpg" || ext === "jpeg"
                                                ? "image/jpeg"
                                                : "image/jpeg";

                        formData.append("credentialUrl", {
                                uri: data.credentialUrl,
                                name: filename,
                                type: mimeType,
                        } as any);
                }

                const response = await API.put(
                        API_ENDPOINTS.DOCTORS.UPDATE_PROFILE,
                        formData,
                        {
                                requiresAuth: true,
                                headers: {
                                        "Content-Type": "multipart/form-data",
                                },
                        }
                );

                return response.data;
        },
        addSchedule: async (data: ScheduleInput) => {
                const { data: response } = await API.post(
                        API_ENDPOINTS.DOCTORS.ADD_SCHEDULE,
                        data,
                        { requiresAuth: true },
                );
                return response;
        },
        getSchedule: async () => {
                const { data: response } = await API.get(
                        API_ENDPOINTS.DOCTORS.SCHEDULE_LIST,
                        { requiresAuth: true },
                );

                return response;
        },
} as const;

const useUpdateDoctorProfile = () => {
        return useMutation({
                mutationFn: doctorsAPI.updateProfile,
                meta: { errorMessage: "Failed to update doctor profile" },
        });
};

const useAddDoctorSchedule = () => {
        return useMutation({
                mutationFn: doctorsAPI.addSchedule,
                meta: { errorMessage: "Failed to add schedule" },
        });
};


const useGetDoctorSchedule = () => {
        return useQuery({
                queryKey: ["doctor-schedule"],
                queryFn: doctorsAPI.getSchedule,
        });
};

export const DOCTORSSERVICES = { useUpdateDoctorProfile, useAddDoctorSchedule, useGetDoctorSchedule };
