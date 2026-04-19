
import { DoctorsResponse } from "@/types/user";
import API_ENDPOINTS from "@/utils/endPoints";
import { useInfiniteQuery } from "@tanstack/react-query";
import API from "../request";




const APPOIMENTAPI = {
        bookAppoiment: async (data: any) => {
                const { data: response } = await API.post(
                        API_ENDPOINTS.PATIENTS.BOOK_APPOINTMENT,
                        data,
                        { requiresAuth: true }
                );
                return response;
        },
        getAllAppointments: async (cursor?: string) => {
                const { data } = await API.get(
                        API_ENDPOINTS.PATIENTS.GET_APPOINTMENTS,
                        {
                                params: { cursor },
                                requiresAuth: true,
                        }
                );
                return data;
        },
}

const useBookAppoiment = () => {
        return APPOIMENTAPI.bookAppoiment;
}

const useGetAllAppointments = () => {
        return useInfiniteQuery({
                queryKey: ["appoinyments"],
                queryFn: ({ pageParam }) =>
                        APPOIMENTAPI.getAllAppointments(pageParam),

                initialPageParam: undefined,
                getNextPageParam: (lastPage: DoctorsResponse) =>
                        lastPage.data.meta.nextCursor ?? undefined,
        });

}


const APPOINTMENTSERVICES = {
        useBookAppoiment,
        useGetAllAppointments
}

export default APPOINTMENTSERVICES
