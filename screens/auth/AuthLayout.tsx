
import { USERAUTHAPI } from "@/config/auth";
import { getAccessToken } from "@/utils/storage";
import { useRouter } from "expo-router";
import React, { ReactNode, useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";

interface ProtectedProps {
        children: ReactNode;
        authentication?: boolean;
}

export default function AuthLayout({
        children,
        authentication = true,
}: ProtectedProps) {
        const router = useRouter();
        const [token, setToken] = useState<string | null | undefined>(undefined);


        useEffect(() => {
                getAccessToken().then(setToken);
        }, []);


        const { data: currentUser, isLoading } = USERAUTHAPI.useUserProfile();

        useEffect(() => {
                if (token === undefined) return;

                if (!token) {
                        if (authentication) router.replace("/Login");
                        return;
                }

                if (!isLoading) {
                        const authStatus = !!currentUser;
                        if (authentication && !authStatus) {
                                router.replace("/Login");
                        } else if (!authentication && authStatus) {
                                router.replace("/(tabs)/home");
                        }
                }
        }, [token, isLoading, currentUser, authentication]);

        if (token === undefined || (token && isLoading)) {
                return (
                        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                                <ActivityIndicator />
                        </View>
                );
        }

        return <>{children}</>;
}
