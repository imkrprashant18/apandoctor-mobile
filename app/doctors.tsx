import { ThemedView } from "@/components/themed-view";
import Button from "@/components/ui/button";
import DatePickerInput from "@/components/ui/date-picker-input";
import FilePicker from "@/components/ui/file-picker";
import Input from "@/components/ui/input";
import SelectInput from "@/components/ui/select-input";
import { Colors, Fonts } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import useUpdateDoctorProfileHandler from "@/hooks/use-doctor-profile";
import AuthLayout from "@/screens/auth/AuthLayout";
import { useUserStore } from "@/store/auth-store";
import { DoctorFormData } from "@/types/user";
import { GENDER_OPTIONS } from "@/utils/raw";
import { Ionicons } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { HelperText, Text } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Doctors() {
        const insets = useSafeAreaInsets();
        const scheme = useColorScheme() ?? "light";
        const t = Colors[scheme];
        const user = useUserStore((state) => state.user);
        const { handleUpdateProfile, isPending } = useUpdateDoctorProfileHandler();
        const router = useRouter();

        const { control, handleSubmit, setValue, watch } = useForm<DoctorFormData>({
                defaultValues: {
                        phone: "",
                        gender: "",
                        address: "",
                        avatar: "",
                        dob: "",
                        specialty: "",
                        experience: 0,
                        opdFee: 0,
                        description: "",
                        credentialUrl: "",
                },
                mode: "onChange",
        });

        const avatar = watch("avatar");
        const credentialUrl = watch("credentialUrl");

        const pickCredential = async () => {
                const result = await DocumentPicker.getDocumentAsync({
                        type: ["image/*"],
                        copyToCacheDirectory: true,
                        multiple: false,
                });

                if (result.canceled) return;

                const file = result.assets?.[0];

                if (!file?.uri) return;

                setValue("credentialUrl", file.uri, {
                        shouldValidate: true,
                        shouldDirty: true,
                        shouldTouch: true,
                });
        };

        const onSubmit = (data: DoctorFormData) => {
                if (!user?.id) return;

                handleUpdateProfile({ ...data, userId: user.id });
        };

        return (
                <AuthLayout>
                        <ThemedView style={styles.container}>
                                <ScrollView
                                        showsVerticalScrollIndicator={false}
                                        contentContainerStyle={[
                                                styles.scroll,
                                                { paddingTop: insets.top + 16 },
                                        ]}
                                >
                                        {/* HEADER */}
                                        <View style={styles.header}>
                                                <TouchableOpacity
                                                        onPress={() => router.push("/home")}
                                                        style={[
                                                                styles.backBtn,
                                                                { backgroundColor: t.inputBg, borderColor: t.inputBorder },
                                                        ]}
                                                >
                                                        <Ionicons name="arrow-back" size={20} color={t.title} />
                                                </TouchableOpacity>

                                                <View>
                                                        <Text
                                                                style={[
                                                                        styles.heading,
                                                                        { color: t.title, fontFamily: Fonts.heading },
                                                                ]}
                                                        >
                                                                {user?.name || "Doctor"} Profile
                                                        </Text>
                                                        <Text
                                                                style={[
                                                                        styles.sub,
                                                                        { color: t.subtitle, fontFamily: Fonts.body },
                                                                ]}
                                                        >
                                                                Complete your doctor profile
                                                        </Text>
                                                </View>
                                        </View>

                                        {/* FORM CARD */}
                                        <View
                                                style={[
                                                        styles.card,
                                                        { backgroundColor: scheme === "light" ? "#fff" : t.inputBg },
                                                ]}
                                        >
                                                {/* Avatar */}
                                                <FilePicker
                                                        selectedFile={avatar}
                                                        onFileSelect={(uri) =>
                                                                setValue("avatar", uri, {
                                                                        shouldValidate: true,
                                                                        shouldDirty: true,
                                                                })
                                                        }
                                                        placeholder="Add profile photo"
                                                />

                                                <Input
                                                        name="phone"
                                                        control={control}
                                                        label="Phone Number"
                                                        type="phone"
                                                        rules={{
                                                                required: "Phone is required",
                                                                pattern: {
                                                                        value: /^[0-9]{10}$/,
                                                                        message: "Enter a valid 10-digit phone number",
                                                                },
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

                                                <Input
                                                        name="specialty"
                                                        control={control}
                                                        label="Specialty"
                                                        type="text"
                                                        rules={{ required: "Specialty is required" }}
                                                />

                                                <Input
                                                        name="experience"
                                                        control={control}
                                                        label="Experience (years)"
                                                        type="number"
                                                        rules={{ required: "Experience is required" }}
                                                />

                                                <Input
                                                        name="opdFee"
                                                        control={control}
                                                        label="OPD Fee"
                                                        type="number"
                                                        rules={{ required: "OPD fee is required" }}
                                                />

                                                <Input
                                                        name="description"
                                                        control={control}
                                                        label="Description"
                                                        type="text"
                                                        rules={{ required: "Description is required" }}
                                                />

                                                {/* Credential Upload */}
                                                <View style={styles.credentialContainer}>
                                                        <TouchableOpacity
                                                                onPress={pickCredential}
                                                                style={[
                                                                        styles.credentialBtn,
                                                                        {
                                                                                backgroundColor: t.inputBg,
                                                                                borderColor: credentialUrl
                                                                                        ? t.tint
                                                                                        : t.inputBorder,
                                                                        },
                                                                ]}
                                                        >
                                                                <Ionicons
                                                                        name={
                                                                                credentialUrl
                                                                                        ? "document-text"
                                                                                        : "cloud-upload-outline"
                                                                        }
                                                                        size={20}
                                                                        color={credentialUrl ? t.tint : t.subtitle}
                                                                />

                                                                <Text
                                                                        style={[
                                                                                styles.credentialText,
                                                                                {
                                                                                        color: credentialUrl ? t.tint : t.subtitle,
                                                                                        fontFamily: Fonts.body,
                                                                                },
                                                                        ]}
                                                                        numberOfLines={1}
                                                                >
                                                                        {credentialUrl
                                                                                ? "Image Selected"
                                                                                : "Upload Credential Image"}
                                                                </Text>
                                                        </TouchableOpacity>

                                                        {!credentialUrl && (
                                                                <HelperText type="error">
                                                                        Credential document is required
                                                                </HelperText>
                                                        )}
                                                </View>

                                                {/* Submit */}
                                                <Button
                                                        variant="primary"
                                                        fullWidth
                                                        onPress={handleSubmit(onSubmit)}
                                                        loading={isPending}
                                                        disabled={isPending}
                                                        style={{ marginTop: 20 }}
                                                >
                                                        Save Profile
                                                </Button>
                                        </View>
                                </ScrollView>
                        </ThemedView>
                </AuthLayout>
        );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
        container: { flex: 1 },
        scroll: { paddingHorizontal: 20, paddingBottom: 40 },
        header: {
                flexDirection: "row",
                alignItems: "center",
                gap: 14,
                marginBottom: 20,
        },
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
        credentialContainer: { marginTop: 10 },
        credentialBtn: {
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                borderWidth: 1,
                borderRadius: 12,
                padding: 14,
                borderStyle: "dashed",
        },
        credentialText: { flex: 1, fontSize: 14 },
});