import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import AuthLayout from '@/screens/auth/AuthLayout';
import { useUserStore } from '@/store/auth-store';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function TabsLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const role = useUserStore((state) => state.user?.role);

  const isPatient = role === 'PATIENT';
  const isDoctor = role === 'DOCTOR';
  const isAdmin = role === 'ADMIN';

  return (
    <AuthLayout>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarStyle: {
            backgroundColor: theme.background,
            borderTopWidth: 1.5,
            elevation: 0,
            height: 85,
            paddingBottom: 20,
            paddingTop: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.05,
            shadowRadius: 10,
          },
          tabBarLabelStyle: {
            fontFamily: Fonts.heading,
            fontSize: 12,
            fontWeight: '600',
            textTransform: 'uppercase',
            marginTop: 4,
          },
          tabBarActiveTintColor: theme.tabIconSelected,
          tabBarInactiveTintColor: theme.tabIconDefault,
        }}
      >
        {/* SHARED — all roles */}
        <Tabs.Screen
          name="home"
          options={{
            title: 'HOME',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="home" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />

        {/* PATIENT only */}
        <Tabs.Screen
          name="patientdoctors"
          options={{
            title: 'DOCTORS',
            href: isPatient ? undefined : null,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="medical" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="appointments"
          options={{
            title: 'APPOINTMENTS',
            href: isPatient ? undefined : null,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="calendar" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />


        {/* DOCTOR only */}
        <Tabs.Screen
          name="schedule"
          options={{
            title: 'SCHEDULE',
            href: isDoctor ? undefined : null,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="time" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="patients-list"
          options={{
            title: 'PATIENTS',
            href: isDoctor ? undefined : null,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="people" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />

        {/* ADMIN only */}
        <Tabs.Screen
          name="users"
          options={{
            title: 'Patients',
            href: isAdmin ? undefined : null,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="people-circle" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />
        <Tabs.Screen
          name="alldoctors"
          options={{
            title: 'Doctors',
            href: isAdmin ? undefined : null,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="medical" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />


        {/* SHARED — all roles */}
        <Tabs.Screen
          name="profile"
          options={{
            title: 'PROFILE',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon focused={focused}>
                <Ionicons name="person" size={22} color={color} />
              </TabIcon>
            ),
          }}
        />



      </Tabs>
    </AuthLayout>
  )
}

function TabIcon({ focused, children }: { focused: boolean; children: React.ReactNode }) {
  return (
    <View style={styles.iconContainer}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    width: 44,
    height: 28,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
