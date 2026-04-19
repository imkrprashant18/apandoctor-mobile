import { DoctorsResponse } from "@/types/user";
import API_ENDPOINTS from "@/utils/endPoints";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import API from "../request";


export const ADMIN_SERVICES = {
        getAllDoctors: async (cursor?: string) => {
                const { data } = await API.get(
                        API_ENDPOINTS.ADMIN.GET_ALL_DOCTORS,
                        {
                                params: { cursor },
                                requiresAuth: true,
                        }
                );
                return data;
        },

        getDoctorById: async (doctorId: string) => {
                const { data } = await API.get(
                        API_ENDPOINTS.ADMIN.GET_DOCTOR_BY_ID(doctorId),
                        { requiresAuth: true }
                );
                return data;
        },

        verifyDoctor: async (userId: string, status: string) => {
                const { data } = await API.patch(
                        API_ENDPOINTS.ADMIN.VERIFY_DOCTOR,
                        { userId, status },
                        { requiresAuth: true }
                );
                return data;
        },
} as const;


export const useGetAllDoctors = () => {
        return useInfiniteQuery({
                queryKey: ["doctors"],
                queryFn: ({ pageParam }) =>
                        ADMIN_SERVICES.getAllDoctors(pageParam),

                initialPageParam: undefined,

                getNextPageParam: (lastPage: DoctorsResponse) =>
                        lastPage.data.meta.nextCursor ?? undefined,
        });
};

export const useGetDoctorById = (doctorId?: string) => {
        return useQuery({
                queryKey: ["doctor", doctorId],
                queryFn: () => ADMIN_SERVICES.getDoctorById(doctorId!),
                enabled: !!doctorId,
        });
};

export const useVerifyDoctor = () => {
        const queryClient = useQueryClient();
        return useMutation({
                mutationFn: ({
                        userId,
                        status,
                }: {
                        userId: string;
                        status: string;
                }) => ADMIN_SERVICES.verifyDoctor(userId, status),

                onSuccess: () => {
                        queryClient.invalidateQueries({ queryKey: ["doctors"] });
                        queryClient.invalidateQueries({ queryKey: ["doctor"] });
                },
        });
};



export const ADMINSERVICES = { useGetAllDoctors, useGetDoctorById, useVerifyDoctor };
export default ADMINSERVICES;