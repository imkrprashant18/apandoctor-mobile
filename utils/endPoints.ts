// Authentication Endpoints
export const AUTH_ENDPOINTS = {
        REGISTER: `/auth/register`,
        LOGIN: `/auth/login`,
        VERIFYOTP: `/auth/verify-otp`,
        GETUSER: `/auth/me`,
} as const;



export const PATIENTS_ENDPOINTS = {
        UPDATE_PROFILE: `/patients`,
        GET_ALL_DOCTORS: `/patients/get-doctors`,
        GET_DOCTOR_BY_ID: (doctorId: string) => `/patients/get-doctors/${doctorId}`,
        GET_DOCTOR_AVALIABLITY: (doctorId: string) => `/patients/get-avaliable/${doctorId}`,
        BOOK_APPOINTMENT: `/patients/appointments`,
        GET_APPOINTMENTS: `/patients/appointments/get-all`,

} as const;

export const DOCTORS_ENDPOINTS = {
        UPDATE_PROFILE: `/doctors`,
        ADD_SCHEDULE: `/doctors/avaliablity`,
        SCHEDULE_LIST: `/doctors/avaliablity/get-avaliablity`,
} as const;

export const ADMIN_ENDPOINTS = {
        GET_ALL_DOCTORS: `/admin/get-doctors`,
        GET_DOCTOR_BY_ID: (doctorId: string) => `/admin/get-doctors/${doctorId}`,
        VERIFY_DOCTOR: `/admin/verify-doctors`,
} as const;
const API_ENDPOINTS = {
        AUTH: AUTH_ENDPOINTS,
        PATIENTS: PATIENTS_ENDPOINTS,
        DOCTORS: DOCTORS_ENDPOINTS,
        ADMIN: ADMIN_ENDPOINTS,
} as const;

export default API_ENDPOINTS;