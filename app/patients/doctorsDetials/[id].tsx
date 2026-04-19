import DoctorSlotsCard from '@/components/card/slots-card'
import {
        useGetDoctorAvaliablities,
        useGetDoctorById
} from '@/config/patients/get-dcotors'
import { Colors, Fonts } from '@/constants/theme'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { useLocalSearchParams } from 'expo-router'
import React, { useState } from 'react'
import {
        ActivityIndicator,
        Image,
        ScrollView,
        StyleSheet,
        Text,
        View
} from 'react-native'

const DoctorDetials = () => {
        const { id } = useLocalSearchParams()
        const colorScheme = useColorScheme() ?? 'light'
        const theme = Colors[colorScheme]
        const isDark = colorScheme === 'dark'

        const { data, isLoading } = useGetDoctorById(id as string)
        const {
                data: doctorAvaliable,
                isLoading: isloading
        } = useGetDoctorAvaliablities(id as string)

        const doctor = data?.data
        const availability = doctorAvaliable?.data

        const [selectedSlot, setSelectedSlot] = useState<string | undefined>()
        console.log(selectedSlot)

        /* -------------------------------
           LOADING
        -------------------------------- */
        if (isLoading || isloading) {
                return (
                        <View style={[styles.center, { backgroundColor: theme.background }]}>
                                <ActivityIndicator size="large" color={theme.title} />
                        </View>
                )
        }

        if (!doctor) {
                return (
                        <View style={[styles.center, { backgroundColor: theme.background }]}>
                                <Text style={{ color: theme.title }}>No doctor found</Text>
                        </View>
                )
        }

        return (
                <ScrollView
                        style={{ flex: 1, backgroundColor: theme.background }}
                        contentContainerStyle={{ padding: 16 }}
                >
                        {/* PROFILE CARD */}
                        <View
                                style={[
                                        styles.card,
                                        {
                                                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : '#fff',
                                                borderColor: isDark ? 'rgba(255,255,255,0.08)' : '#eee',
                                        },
                                ]}
                        >
                                {doctor.avatar && (
                                        <Image source={{ uri: doctor.avatar }} style={styles.avatar} />
                                )}

                                <Text style={[styles.name, { color: theme.title }]}>
                                        {doctor.name?.trim()}
                                </Text>

                                <Text style={[styles.specialty, { color: theme.subtitle }]}>
                                        {doctor.specialty}
                                </Text>

                                <Text style={[styles.info, { color: theme.subtitle }]}>
                                        {doctor.email}
                                </Text>

                                <Text style={[styles.info, { color: theme.subtitle }]}>
                                        {doctor.phone}
                                </Text>

                                <Text style={[styles.info, { color: theme.subtitle }]}>
                                        Experience: {doctor.experience} yrs
                                </Text>

                                <Text style={[styles.info, { color: theme.subtitle }]}>
                                        OPD Fee: Rs {doctor.opdFee}
                                </Text>
                        </View>

                        {/* SLOTS CARD */}
                        {availability && (
                                <DoctorSlotsCard
                                        doctor={availability.doctor}
                                        days={availability.days}
                                        selectedSlot={selectedSlot}
                                        onSelectSlot={(slot) => setSelectedSlot(slot.startTime)}
                                />
                        )}
                </ScrollView>
        )
}

export default DoctorDetials

/* -------------------------------
   STYLES
-------------------------------- */
const styles = StyleSheet.create({
        center: {
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
        },

        card: {
                borderWidth: 1,
                borderRadius: 20,
                padding: 20,
                alignItems: 'center',
                marginBottom: 20,
        },

        avatar: {
                width: 100,
                height: 100,
                borderRadius: 50,
                marginBottom: 12,
        },

        name: {
                fontSize: 20,
                fontFamily: Fonts.heading,
                marginBottom: 4,
        },

        specialty: {
                fontSize: 14,
                marginBottom: 10,
        },

        info: {
                fontSize: 13,
                marginBottom: 4,
        },
})