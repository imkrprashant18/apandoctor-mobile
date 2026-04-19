import { User } from "@/types/user";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

type UserState = {
        user: User | null;
        isLoading: boolean;
        setUser: (user: User) => void;
        clearUser: () => void;
        setLoading: (loading: boolean) => void;
};

export const useUserStore = create<UserState>()(
        immer((set) => ({
                user: null,
                isLoading: false,

                setUser: (user) =>
                        set((state) => {
                                state.user = user;
                        }),

                clearUser: () =>
                        set((state) => {
                                state.user = null;
                        }),

                setLoading: (loading) =>
                        set((state) => {
                                state.isLoading = loading;
                        }),
        }))
);