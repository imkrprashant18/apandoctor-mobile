import AppModal from '@/components/modal';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import AuthLayout from '@/screens/auth/AuthLayout';
import { useUserStore } from '@/store/auth-store';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { StyleSheet } from 'react-native';

export default function Home() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const router = useRouter();

  const user = useUserStore((state) => state.user);

  const [showRoleModal, setShowRoleModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (user?.role === 'UNASSIGNED') {
        setShowRoleModal(true);
      } else {
        setShowRoleModal(false);
      }
    }, [user?.role])
  );

  const handleRoleSelect = useCallback(
    async (role: 'PATIENT' | 'DOCTOR') => {
      try {
        setShowRoleModal(false);
        if (role === 'DOCTOR') {
          router.replace('/doctors');
        } else {
          router.replace('/patients');
        }
      } catch (error) {
        console.log('Role update failed:', error);
      }
    },
    [router]
  );

  return (
    <AuthLayout authentication={true}>

      <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>
          Welcome to ApanDoctor!
        </ThemedText>
      </ThemedView>

      <AppModal
        visible={showRoleModal}
        title="Choose Your Role"
        description="Continue as Doctor or Patient"
        onClose={() => {
          if (user?.role === 'UNASSIGNED') {
            return;
          }
          setShowRoleModal(false);
        }}
        actions={[
          {
            label: 'Continue as Doctor',
            variant: 'primary',
            onPress: () => handleRoleSelect('DOCTOR'),
          },
          {
            label: 'Continue as Patient',
            variant: 'primary',
            onPress: () => handleRoleSelect('PATIENT'),
          },
        ]}
      />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.heading,
    marginBottom: 12,
  },
});