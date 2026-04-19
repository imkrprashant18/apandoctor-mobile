import { User } from "@/types/user";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const USER_KEY = "user_data";

const storage = {
        async get(key: string): Promise<string | null> {
                if (Platform.OS === "web") return localStorage.getItem(key);
                return SecureStore.getItemAsync(key);
        },
        async set(key: string, value: string): Promise<void> {
                if (Platform.OS === "web") { localStorage.setItem(key, value); return; }
                await SecureStore.setItemAsync(key, value);
        },
        async remove(key: string): Promise<void> {
                if (Platform.OS === "web") { localStorage.removeItem(key); return; }
                await SecureStore.deleteItemAsync(key);
        },
};

export const saveAccessToken = (token: string) => storage.set(ACCESS_TOKEN_KEY, token);
export const getAccessToken = () => storage.get(ACCESS_TOKEN_KEY);
export const removeAccessToken = () => storage.remove(ACCESS_TOKEN_KEY);

export const saveRefreshToken = (token: string) => storage.set(REFRESH_TOKEN_KEY, token);
export const getRefreshToken = () => storage.get(REFRESH_TOKEN_KEY);
export const removeRefreshToken = () => storage.remove(REFRESH_TOKEN_KEY);

export const saveUser = (user: User) => storage.set(USER_KEY, JSON.stringify(user));
export const getUser = async () => {
        const data = await storage.get(USER_KEY);
        return data ? JSON.parse(data) : null;
};
export const removeUser = () => storage.remove(USER_KEY);

export const clearAuthStorage = () =>
        Promise.all([removeAccessToken(), removeRefreshToken(), removeUser()]);
