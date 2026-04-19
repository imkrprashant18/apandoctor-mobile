import { ThemedView } from "@/components/themed-view";
import Button from "@/components/ui/button";
import DatePickerInput from "@/components/ui/date-picker-input";
import FilePicker from "@/components/ui/file-picker";
import Input from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Colors, Fonts } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import useUpdatePatientProfileHandler from "@/hooks/use-patients-profile";
import AuthLayout from "@/screens/auth/AuthLayout";
import { useUserStore } from "@/store/auth-store";
import { PatientFormData } from "@/types/user";
import { GENDER_OPTIONS } from "@/utils/raw";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { HelperText, Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Patients() {
        const insets = useSafeAreaInsets();
        const scheme = useColorScheme() ?? "light";
        const t = Colors[scheme];
        const user = useUserStore((state) => state.user);
        const { handleUpdateProfile, isPending } = useUpdatePatientProfileHandler();
        const router = useRouter();
        const { control, handleSubmit, setValue, watch } = useForm<PatientFormData>({
                defaultValues: { phone: "", gender: "", address: "", avatar: "", dob: "" },
        });
        const avatar = watch("avatar");
        const onSubmit = (data: PatientFormData) => {
                if (!user?.id) return;
                handleUpdateProfile({ ...data, userId: user.id });
        };

        return (
                <AuthLayout>
                        <ThemedView style={styles.container}>
                                <ScrollView
                                        showsVerticalScrollIndicator={false}
                                        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 16 }]}
                                >
                                        <View style={styles.header}>
                                                <TouchableOpacity onPress={() => router.push("/home")} style={[styles.backBtn, { backgroundColor: t.inputBg, borderColor: t.inputBorder }]}>
                                                        <Ionicons name="arrow-back" size={20} color={t.title} />
                                                </TouchableOpacity>
                                                <View>
                                                        <Text style={[styles.heading, { color: t.title, fontFamily: Fonts.heading }]}>
                                                                {user?.name || "Patient"} Profile
                                                        </Text>
                                                        <Text style={[styles.sub, { color: t.subtitle, fontFamily: Fonts.body }]}>
                                                                Complete your profile information
                                                        </Text>
                                                </View>
                                        </View>

                                        <View style={[styles.card, { backgroundColor: scheme === "light" ? "#FFFFFF" : t.inputBg }]}>
                                                {/* Avatar */}
                                                <Controller
                                                        control={control}
                                                        name="avatar"
                                                        rules={{ required: "Profile photo is required" }}
                                                        render={({ fieldState: { error } }) => (
                                                                <View>
                                                                        <FilePicker
                                                                                selectedFile={avatar}
                                                                                onFileSelect={(uri) => setValue("avatar", uri, { shouldValidate: true })}
                                                                                placeholder="Add profile photo"
                                                                        />
                                                                        <HelperText type="error" visible={!!error} style={styles.avatarError}>
                                                                                {error?.message}
                                                                        </HelperText>
                                                                </View>
                                                        )}
                                                />

                                                <Input
                                                        name="phone"
                                                        control={control}
                                                        label="Phone Number"
                                                        type="phone"
                                                        rules={{
                                                                required: "Phone is required",
                                                                pattern: { value: /^[0-9]{10}$/, message: "Enter a valid 10-digit phone number" },
                                                        }}
                                                />

                                                <SelectInput
                                                        name="gender"
                                                        control={control}
                                                        label="Gender"
                                                        options={GENDER_OPTIONS}
                                                        rules={{ required: "Gender is required" }}
                                                />

                                                <DatePickerInput
                                                        name="dob"
                                                        control={control}
                                                        label="Date of Birth"
                                                        rules={{ required: "Date of birth is required" }}
                                                />

                                                <Input
                                                        name="address"
                                                        control={control}
                                                        label="Address"
                                                        type="text"
                                                        rules={{ required: "Address is required" }}
                                                />

                                                <Button variant="primary" fullWidth onPress={handleSubmit(onSubmit)}
                                                        loading={isPending} disabled={isPending} style={{ marginTop: 20 }}>
                                                        Save Profile
                                                </Button>
                                        </View>
                                </ScrollView>
                        </ThemedView>
                </AuthLayout>
        );
}

const styles = StyleSheet.create({
        container: { flex: 1 },
        scroll: { paddingHorizontal: 20, paddingBottom: 40 },
        header: { flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 20 },
        backBtn: {
                width: 40,
                height: 40,
                borderRadius: 12,
                borderWidth: 1,
                justifyContent: "center",
                alignItems: "center",
        },
        heading: { fontSize: 22, marginBottom: 2 },
        sub: { fontSize: 13, opacity: 0.7 },
        card: {
                borderRadius: 24,
                padding: 22,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.05,
                shadowRadius: 12,
                elevation: 4,
        },
        avatarError: { textAlign: "center", marginTop: -8 },
});
