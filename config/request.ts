
import { LoginResponse } from "@/types/user";
import { handleApiError } from "@/utils/handleError";
import { getAccessToken, getRefreshToken, removeRefreshToken, removeUser, saveAccessToken, saveRefreshToken } from "@/utils/storage";
import axios, {
        AxiosError,
        AxiosResponse,
        InternalAxiosRequestConfig,
} from "axios";

import { Platform } from "react-native";

const baseURL = Platform.OS === "web"
        ? "/api/v1"
        : "https://apandoctor.prashantmahato.com.np/api/v1"

if (!baseURL) {
        throw new Error("Missing NEXT_PUBLIC_API_BASE_URL in environment variables");
}

const API = axios.create({
        baseURL,
        headers: {
                "Content-Type": "application/json",
        },
});

//  Request Interceptor
API.interceptors.request.use(
        async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
                const token = await getAccessToken();
                if (config.headers && token && config.requiresAuth !== false) {
                        config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
        },

        (error: AxiosError) => Promise.reject(error)
);

// Response Interceptor – Handles token refresh
API.interceptors.response.use(
        (response: AxiosResponse) => response,
        async (error: AxiosError) => {
                const originalRequest = error.config as InternalAxiosRequestConfig & {
                        _retry?: boolean;
                };

                if (error.response?.status === 401 && !originalRequest._retry) {
                        originalRequest._retry = true;
                        const refreshToken = await getRefreshToken();
                        if (!refreshToken) {
                                removeUser();
                                return Promise.reject(error);
                        }
                        try {
                                const res = await axios.post<LoginResponse>(
                                        `${baseURL}/auth/refresh`,
                                        { refresh_token: refreshToken },
                                );
                                const newToken = res.data?.accessToken;
                                const newRefreshToken = res.data?.refreshToken;
                                await saveAccessToken(newToken);
                                await saveRefreshToken(newRefreshToken);
                                handleApiError(error);
                                return API(originalRequest);
                        } catch (refreshError) {
                                removeUser();
                                removeRefreshToken();
                                return Promise.reject(refreshError);
                        }
                }

                return Promise.reject(error);
        }
);

export default API;