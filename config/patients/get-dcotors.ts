import { DoctorsResponse } from "@/types/user";
import API_ENDPOINTS from "@/utils/endPoints";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import API from "../request";


export const PATIENTDDOCTORSERVICES = {
        getAllDoctors: async (cursor?: string) => {
                const { data } = await API.get(
                        API_ENDPOINTS.PATIENTS.GET_ALL_DOCTORS,
                        {
                                params: { cursor },
                                requiresAuth: true,
                        }
                );
                return data;
        },

        getDoctorById: async (doctorId: string) => {
                const { data } = await API.get(
                        API_ENDPOINTS.PATIENTS.GET_DOCTOR_BY_ID(doctorId),
                        { requiresAuth: true }
                );
                return data;
        },
        getDoctorAvaliablities: async (doctorId: string) => {
                const { data } = await API.get(
                        API_ENDPOINTS.PATIENTS.GET_DOCTOR_AVALIABLITY(doctorId),
                        { requiresAuth: true }
                );
                return data;
        },


} as const;


export const useGetAllDoctors = () => {
        return useInfiniteQuery({
                queryKey: ["doctors"],
                queryFn: ({ pageParam }) =>
                        PATIENTDDOCTORSERVICES.getAllDoctors(pageParam),

                initialPageParam: undefined,

                getNextPageParam: (lastPage: DoctorsResponse) =>
                        lastPage.data.meta.nextCursor ?? undefined,
        });
};

export const useGetDoctorById = (doctorId?: string) => {
        return useQuery({
                queryKey: ["doctor", doctorId],
                queryFn: () => PATIENTDDOCTORSERVICES.getDoctorById(doctorId!),
                enabled: !!doctorId,
        });
};

export const useGetDoctorAvaliablities = (doctorId?: string) => {
        return useQuery({
                queryKey: ["doctor", doctorId, "avaliablities"],
                queryFn: () => PATIENTDDOCTORSERVICES.getDoctorAvaliablities(doctorId!),
                enabled: !!doctorId,
        });
};






export const PATIENTSDOCTORSSERVICES = { useGetAllDoctors, useGetDoctorById, useGetDoctorAvaliablities };
export default PATIENTSDOCTORSSERVICES