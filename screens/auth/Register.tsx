import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { Colors, Fonts } from '@/constants/theme';
import useRegisterHandler from '@/hooks/use-register';
import { RegisterInput } from '@/types/user';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, TouchableOpacity, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RegisterScreen() {
        const insets = useSafeAreaInsets();
        const themeName = useColorScheme() ?? 'light';
        const theme = Colors[themeName];

        const { control, handleSubmit } = useForm({
                defaultValues: {
                        name: '',
                        email: '',
                        password: '',
                }
        });

        const { handleRegister, isPending } = useRegisterHandler()
        const onRegister = (data: RegisterInput) => {
                handleRegister(data)
        };

        return (
                <ThemedView style={styles.container}>
                        <LinearGradient
                                colors={[theme.gradientStart, theme.gradientMid, theme.gradientEnd]}
                                style={[styles.background, { paddingTop: insets.top + 20 }]}
                        >
                                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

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
                                                <ThemedText type="title" style={styles.title}>Create Account</ThemedText>
                                                <ThemedText style={styles.subHeader}>Join our Clinical Sanctuary today</ThemedText>
                                        </View>

                                        {/* Register Card */}
                                        <View style={[styles.card, { backgroundColor: themeName === 'light' ? '#FFFFFF' : theme.inputBg }]}>

                                                <Input
                                                        name="name"
                                                        control={control}
                                                        label="Full Name"
                                                        type="text"
                                                        rules={{ required: 'Name is required' }}
                                                />

                                                <Input
                                                        name="email"
                                                        control={control}
                                                        label="Email Address"
                                                        type="email"
                                                        rules={{
                                                                required: 'Email is required',
                                                                pattern: {
                                                                        value: /\S+@\S+\.\S+/,
                                                                        message: 'Entered value does not match email format',
                                                                }
                                                        }}
                                                />

                                                <Input
                                                        name="password"
                                                        control={control}
                                                        label="Password"
                                                        type="password"
                                                        rules={{
                                                                required: 'Password is required',
                                                                minLength: { value: 8, message: 'Minimum 8 characters' }
                                                        }}
                                                />

                                                <ThemedText style={styles.termsText}>
                                                        By signing up, you agree to our
                                                        <ThemedText style={{ color: theme.primaryBtnBg, fontFamily: Fonts.heading }}> Terms & Conditions</ThemedText>
                                                </ThemedText>

                                                <Button
                                                        variant="primary"
                                                        fullWidth
                                                        textStyle={{ color: theme.primaryBtnText }}
                                                        onPress={handleSubmit(onRegister)}
                                                        loading={isPending}
                                                >
                                                        Create Account
                                                </Button>


                                        </View>

                                        {/* Footer Navigation */}
                                        <View style={styles.footer}>
                                                <ThemedText style={styles.hasAccount}>Already have an account? </ThemedText>
                                                <TouchableOpacity>
                                                        <ThemedText style={[styles.loginLink, { color: theme.primaryBtnBg }]}>Login</ThemedText>
                                                </TouchableOpacity>
                                        </View>

                                </ScrollView>
                        </LinearGradient>
                </ThemedView>
        );
}

const styles = StyleSheet.create({
        container: { flex: 1 },
        background: { flex: 1, paddingHorizontal: 25 },
        scrollContent: { paddingBottom: 40 },
        logoContainer: {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 30,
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
                fontSize: 22,
                fontFamily: Fonts.logo,
                fontWeight: '700',
        },
        headerTextSection: { marginBottom: 25 },
        title: { fontSize: 28, fontFamily: Fonts.heading },
        subHeader: { fontSize: 15, fontFamily: Fonts.body, opacity: 0.6, marginTop: 4 },
        card: {
                borderRadius: 24,
                padding: 22,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.05,
                shadowRadius: 12,
                elevation: 4,
        },
        termsText: {
                fontSize: 12,
                fontFamily: Fonts.body,
                textAlign: 'center',
                marginVertical: 10,
                opacity: 0.7,
        },


        footer: {
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 30,
        },
        hasAccount: { fontFamily: Fonts.body, fontSize: 14, opacity: 0.7 },
        loginLink: { fontFamily: Fonts.heading, fontSize: 14, fontWeight: 'bold' },
});