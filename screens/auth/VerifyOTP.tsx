import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Button from '@/components/ui/button';
import { Colors, Fonts } from '@/constants/theme';
import useVerifyOtpHandler from '@/hooks/use-verify-otp';
import { VerifyFormData, verifySchema } from '@/utils/validations-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, TextInput, TouchableOpacity, View, useColorScheme } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function VerifyScreen() {
        const insets = useSafeAreaInsets();
        const themeName = useColorScheme() ?? 'light';
        const theme = Colors[themeName];
        const router = useRouter();
        const { email } = useLocalSearchParams<{ email: string }>();
        const inputRef = useRef<TextInput>(null);

        const { control, handleSubmit, formState: { errors } } = useForm<VerifyFormData>({
                resolver: zodResolver(verifySchema),
                defaultValues: { otp: '' },
        });

        const { handleVerifyOtp, isPending } = useVerifyOtpHandler(email ?? '');

        const onSubmit = (data: VerifyFormData) => {
                handleVerifyOtp(data.otp);
        };

        return (
                <ThemedView style={styles.container}>
                        <LinearGradient
                                colors={[theme.gradientStart, theme.gradientMid, theme.gradientEnd]}
                                style={[styles.background, { paddingTop: insets.top + 20 }]}
                        >
                                {/* Logo Section */}
                                <View style={styles.logoContainer}>
                                        <View style={styles.logoIcon}>
                                                <ThemedText style={styles.plusIcon}>+</ThemedText>
                                        </View>
                                        <ThemedText style={[styles.logoText, { color: theme.logoText }]}>
                                                Apan Doctor
                                        </ThemedText>
                                </View>

                                {/* Header */}
                                <View style={styles.headerTextSection}>
                                        <ThemedText type="title" style={styles.title}>Verify Your Identity</ThemedText>
                                        <ThemedText style={styles.subHeader}>
                                                Enter the 6-digit code sent to{email ? ` ${email}` : ' your email'}
                                        </ThemedText>
                                </View>

                                {/* OTP Card */}
                                <View style={[styles.card, { backgroundColor: themeName === 'light' ? '#FFFFFF' : theme.inputBg }]}>

                                        <Controller
                                                control={control}
                                                name="otp"
                                                render={({ field: { onChange, value } }) => (
                                                        <View style={styles.otpWrapper}>
                                                                <TextInput
                                                                        ref={inputRef}
                                                                        value={value}
                                                                        onChangeText={(val) => val.length <= 6 && onChange(val)}
                                                                        keyboardType="number-pad"
                                                                        style={styles.hiddenInput}
                                                                        autoFocus
                                                                />
                                                                <Pressable style={styles.otpRow} onPress={() => inputRef.current?.focus()}>
                                                                        {[...Array(6)].map((_, i) => (
                                                                                <View
                                                                                        key={i}
                                                                                        style={[
                                                                                                styles.otpBox,
                                                                                                { backgroundColor: theme.inputBg, borderColor: theme.inputBorder },
                                                                                                value.length === i && { borderColor: theme.inputActiveBorder, borderWidth: 2 },
                                                                                        ]}
                                                                                >
                                                                                        <ThemedText style={[styles.otpChar, { color: theme.inputText }]}>
                                                                                                {value[i] || ''}
                                                                                        </ThemedText>
                                                                                </View>
                                                                        ))}
                                                                </Pressable>
                                                                {errors.otp && (
                                                                        <ThemedText style={styles.errorText}>{errors.otp.message}</ThemedText>
                                                                )}
                                                        </View>
                                                )}
                                        />

                                        <Button
                                                variant="primary"
                                                fullWidth
                                                style={{ ...styles.verifyBtn, backgroundColor: theme.primaryBtnBg }}
                                                textStyle={{ color: theme.primaryBtnText }}
                                                onPress={handleSubmit(onSubmit)}
                                                loading={isPending}
                                        >
                                                Verify Now
                                        </Button>

                                        <View style={styles.resendContainer}>
                                                <ThemedText style={styles.resendLabel}>Didn't receive the code? </ThemedText>
                                                <TouchableOpacity>
                                                        <ThemedText style={[styles.resendLink, { color: theme.primaryBtnBg }]}>Resend</ThemedText>
                                                </TouchableOpacity>
                                        </View>
                                </View>

                                {/* Footer */}
                                <View style={styles.footer}>
                                        <ThemedText style={styles.backLabel}>Back to </ThemedText>
                                        <TouchableOpacity onPress={() => router.push('/Login')}>
                                                <ThemedText style={[styles.backLink, { color: Colors.primary }]}>Login</ThemedText>
                                        </TouchableOpacity>
                                </View>
                        </LinearGradient>
                </ThemedView>
        );
}

const styles = StyleSheet.create({
        container: { flex: 1 },
        background: { flex: 1, paddingHorizontal: 25 },
        logoContainer: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 40,
        },
        logoIcon: {
                backgroundColor: '#005FA3',
                width: 32,
                height: 32,
                borderRadius: 8,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 10,
        },
        plusIcon: { color: 'white', fontSize: 18, fontWeight: 'bold' },
        logoText: { fontSize: 24, fontFamily: Fonts.logo, fontWeight: '700' },
        headerTextSection: { marginBottom: 30 },
        title: { fontSize: 28, fontFamily: Fonts.heading },
        subHeader: { fontSize: 15, fontFamily: Fonts.body, opacity: 0.6, marginTop: 5 },
        card: {
                borderRadius: 24,
                padding: 24,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.05,
                shadowRadius: 10,
                elevation: 3,
        },
        otpWrapper: { width: '100%', marginBottom: 10 },
        hiddenInput: { position: 'absolute', width: 0, height: 0, opacity: 0 },
        otpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
        otpBox: {
                width: 46,
                height: 56,
                borderRadius: 10,
                borderWidth: 1,
                justifyContent: 'center',
                alignItems: 'center',
        },
        otpChar: { fontSize: 22, fontFamily: Fonts.heading },
        errorText: { fontSize: 12, color: Colors.danger, marginTop: 4, fontFamily: Fonts.body },
        verifyBtn: { marginTop: 16, height: 54, borderRadius: 12 },
        resendContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
        resendLabel: { fontSize: 13, fontFamily: Fonts.body, opacity: 0.6 },
        resendLink: { fontSize: 13, fontFamily: Fonts.heading, fontWeight: 'bold' },
        footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 40 },
        backLabel: { fontFamily: Fonts.body, fontSize: 14, opacity: 0.7 },
        backLink: { fontFamily: Fonts.heading, fontSize: 14, fontWeight: 'bold' },
});
