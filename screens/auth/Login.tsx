import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { Colors, Fonts } from '@/constants/theme';
import { useLoginHandler } from '@/hooks/use-login';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
        const insets = useSafeAreaInsets();
        const themeName = useColorScheme() ?? 'light';
        const theme = Colors[themeName];
        const { control, handleSubmit } = useForm();
        const router = useRouter();
        const { handleLogin, isPending } = useLoginHandler();
        const onLogin = (data: any) => {
                handleLogin(data);
        }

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

                                {/* Header Text */}
                                <View style={styles.headerTextSection}>
                                        <ThemedText type="title" style={styles.welcomeBack}>Welcome Back</ThemedText>
                                        <ThemedText style={styles.subHeader}>Sign in to your Clinical Sanctuary</ThemedText>
                                </View>

                                {/* Login Card */}
                                <View style={[styles.card, { backgroundColor: themeName === 'light' ? '#FFFFFF' : theme.inputBg }]}>
                                        <Input
                                                name="email"
                                                control={control}
                                                label="Email Address"
                                                type="email"
                                                rules={{ required: 'Email is required' }}
                                        />

                                        <View style={styles.passwordHeader}>
                                                <TouchableOpacity>
                                                        <ThemedText style={styles.forgotPassword}>Forgot Password?</ThemedText>
                                                </TouchableOpacity>
                                        </View>

                                        <Input
                                                name="password"
                                                control={control}
                                                label="Password"
                                                type="password"
                                                rules={{ required: 'Password is required' }}
                                        />

                                        <Button
                                                variant="primary"
                                                fullWidth={true}
                                                style={{ ...styles.loginBtn, backgroundColor: theme.primaryBtnBg }}
                                                textStyle={{ color: theme.primaryBtnText }}
                                                onPress={handleSubmit(onLogin)}
                                                loading={isPending}
                                        >
                                                Login
                                        </Button>




                                </View>

                                {/* Footer */}
                                <View style={styles.footer}>
                                        <ThemedText style={styles.noAccount}>Don't have an account? </ThemedText>
                                        <TouchableOpacity onPress={() => router.push("/SignUp")}>
                                                <ThemedText style={[styles.signUp, { color: Colors.primary }]}>Sign Up</ThemedText>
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
        logoText: {
                fontSize: 24,
                fontFamily: Fonts.logo,
                fontWeight: '700',
        },
        headerTextSection: {
                marginBottom: 30,
        },
        welcomeBack: {
                fontSize: 28,
                fontFamily: Fonts.heading,
        },
        subHeader: {
                fontSize: 16,
                fontFamily: Fonts.body,
                opacity: 0.6,
                marginTop: 5,
        },
        card: {
                borderRadius: 24,
                padding: 24,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.05,
                shadowRadius: 10,
                elevation: 3,
        },
        passwordHeader: {
                flexDirection: 'row',
                justifyContent: 'flex-end',
                zIndex: 1,
        },
        forgotPassword: {
                fontSize: 12,
                fontFamily: Fonts.heading,
                color: '#008B8B', // Teal color from design
        },
        loginBtn: {
                marginTop: 10,
                height: 54,
                borderRadius: 12,
        },
        dividerContainer: {
                flexDirection: 'row',
                alignItems: 'center',
                marginVertical: 25,
        },

        footer: {
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 40,
        },
        noAccount: {
                fontFamily: Fonts.body,
                fontSize: 14,
                opacity: 0.7,
        },
        signUp: {
                fontFamily: Fonts.heading,
                fontSize: 14,
                fontWeight: 'bold',
        },
});