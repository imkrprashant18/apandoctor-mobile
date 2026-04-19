import { Colors, Fonts } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useUserStore } from "@/store/auth-store";
import { Doctor } from "@/types/user";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";

type Props = {
        doctor: Doctor;
        onPress?: () => void;
};

const DoctorCard = ({ doctor, onPress }: Props) => {
        const colorScheme = useColorScheme() ?? "light";
        const theme = Colors[colorScheme];
        const router = useRouter();
        const user = useUserStore((state) => state.user)

        const handleCardPress = () => {
                if (user?.role === "ADMIN") {
                        router.push(`/doctorsDetials/${doctor.id}`);
                }
                else {
                        router.push(`/patients/doctorsDetials/${doctor.id}`);
                }
                if (onPress) onPress();
        };

        return (
                <>

                        <Card
                                style={[
                                        styles.card,
                                        {
                                                backgroundColor: theme.background,
                                                borderWidth: 1,
                                        },
                                ]}
                                onPress={handleCardPress}
                                mode="elevated"
                        >
                                <Card.Content style={styles.content}>
                                        <Avatar.Image
                                                size={64}
                                                source={{ uri: doctor.avatar }}
                                                style={{ backgroundColor: theme.subtitle }}
                                        />

                                        <View style={{ flex: 1 }}>
                                                <Text
                                                        style={[
                                                                styles.name,
                                                                { color: theme.title },
                                                        ]}
                                                >
                                                        {doctor.name}
                                                        <Text>
                                                                {doctor.verificationStatus}</Text>
                                                </Text>


                                                <Text
                                                        style={[
                                                                styles.specialty,
                                                                { color: theme.subtitle },
                                                        ]}
                                                >
                                                        {doctor.specialty}
                                                </Text>

                                                <Text
                                                        style={[
                                                                styles.meta,
                                                                { color: theme.helpText },
                                                        ]}
                                                >
                                                        {doctor.experience} yrs experience
                                                </Text>

                                                <Text
                                                        style={[
                                                                styles.meta,
                                                                { color: theme.statValue },
                                                        ]}
                                                >
                                                        Rs. {doctor.opdFee}
                                                </Text>
                                        </View>
                                </Card.Content>
                        </Card>

                </>
        );
};

export default DoctorCard;

const styles = StyleSheet.create({
        card: {
                marginBottom: 12,
                borderRadius: 16,
                borderColor: Colors.primary,
        },
        content: {
                flexDirection: "row",
                alignItems: "center",
                gap: 12,
        },
        name: {
                fontSize: 16,
                fontFamily: Fonts.heading,
                marginBottom: 2,
        },
        specialty: {
                fontSize: 14,
                marginBottom: 4,
                fontFamily: Fonts.body,
        },
        meta: {
                fontSize: 12,
                fontFamily: Fonts.body,
        },
});