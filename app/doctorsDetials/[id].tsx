import Button from '@/components/ui/button'
import ADMINSERVICES from '@/config/admin'
import { Colors, Fonts } from '@/constants/theme'
import { useColorScheme } from '@/hooks/use-color-scheme'
import useVerifyDoctorHandlers from '@/hooks/use-verify-doctors'
import { useLocalSearchParams } from 'expo-router'
import React from 'react'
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

        const { data, isLoading } = ADMINSERVICES.useGetDoctorById(id as string)
        const { handleVerifyDoctor, isPending } = useVerifyDoctorHandlers()
        const doctor = data?.data
        const [actionType, setActionType] = React.useState<
                "VERIFIED" | "REJECTED" | null
        >(null)

        if (isLoading) {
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

        const formatTime = (date: string) =>
                new Date(date).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                })

        const formatDate = (date: string) =>
                new Date(date).toLocaleDateString([], {
                        month: 'short',
                        day: '2-digit',
                        year: 'numeric',
                })




        const handleVerify = () => {
                setActionType("VERIFIED")

                handleVerifyDoctor(doctor.id, "VERIFIED", {
                        onSettled: () => setActionType(null),
                })
        }

        const handleReject = () => {
                setActionType("REJECTED")

                handleVerifyDoctor(doctor.id, "REJECTED", {
                        onSettled: () => setActionType(null),
                })
        }


        return (
                <ScrollView
                        style={{ flex: 1, backgroundColor: theme.background, position: 'relative' }}
                        contentContainerStyle={{ padding: 16 }}
                >
                        {/* 🔹 Profile Card */}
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

                                <View
                                        style={[
                                                styles.badge,
                                                {
                                                        backgroundColor:
                                                                doctor.verificationStatus === 'VERIFIED'
                                                                        ? '#22c55e20'
                                                                        : doctor.verificationStatus === 'REJECTED'
                                                                                ? '#ef444420'
                                                                                : '#f59e0b20',
                                                        borderColor:
                                                                doctor.verificationStatus === 'VERIFIED'
                                                                        ? '#22c55e'
                                                                        : doctor.verificationStatus === 'REJECTED'
                                                                                ? '#ef4444'
                                                                                : '#f59e0b',
                                                },
                                        ]}
                                >
                                        <Text
                                                style={[
                                                        styles.badgeText,
                                                        {
                                                                color:
                                                                        doctor.verificationStatus === 'VERIFIED'
                                                                                ? '#22c55e'
                                                                                : doctor.verificationStatus === 'REJECTED'
                                                                                        ? '#ef4444'
                                                                                        : '#f59e0b',
                                                        },
                                                ]}
                                        >
                                                {doctor.verificationStatus}
                                        </Text>
                                </View>


                        </View>
                        <View

                                style={styles.cedBox}
                        >
                                {doctor.credentialUrl &&
                                        <Image source={{ uri: doctor.credentialUrl }} style={styles.credentialUrl} />
                                }
                        </View>

                        {/* 🔹 Availability Section */}
                        <Text style={[styles.sectionTitle, { color: theme.title }]}>
                                Availability
                        </Text>

                        {
                                doctor.availabilities?.length ? (
                                        doctor.availabilities.map((item: any) => (
                                                <View
                                                        key={item.id}
                                                        style={[
                                                                styles.availabilityCard,
                                                                {
                                                                        backgroundColor: isDark
                                                                                ? 'rgba(255,255,255,0.04)'
                                                                                : '#fff',
                                                                        borderColor: isDark
                                                                                ? 'rgba(255,255,255,0.08)'
                                                                                : '#eee',
                                                                },
                                                        ]}
                                                >
                                                        <Text style={[styles.date, { color: theme.title }]}>
                                                                {formatDate(item.startTime)}
                                                        </Text>

                                                        <Text style={[styles.time, { color: theme.subtitle }]}>
                                                                {formatTime(item.startTime)} - {formatTime(item.endTime)}
                                                        </Text>
                                                </View>
                                        ))
                                ) : (
                                        <Text style={{ color: theme.subtitle }}>
                                                No availability found
                                        </Text>
                                )
                        }

                        <View style={styles.buttonRow}>

                                {doctor.verificationStatus === "PENDING" && (
                                        <>
                                                <View style={styles.btnView}>
                                                        <Button
                                                                variant="success"
                                                                onPress={handleVerify}
                                                                loading={isPending && actionType === "VERIFIED"}
                                                                disabled={isPending}
                                                        >
                                                                Approve
                                                        </Button>
                                                </View>

                                                <View style={styles.btnView}>
                                                        <Button
                                                                variant="danger"
                                                                onPress={handleReject}
                                                                loading={isPending && actionType === "REJECTED"}
                                                                disabled={isPending}
                                                        >
                                                                Reject
                                                        </Button>
                                                </View>
                                        </>
                                )}


                                {doctor.verificationStatus === "VERIFIED" && (
                                        <View style={styles.btnView}>
                                                <Button
                                                        variant="danger"
                                                        onPress={handleReject}
                                                        loading={isPending && actionType === "REJECTED"}
                                                        disabled={isPending}
                                                >
                                                        Reject
                                                </Button>
                                        </View>
                                )}

                                {doctor.verificationStatus === "REJECTED" && (
                                        <View style={styles.btnView}>
                                                <Button
                                                        variant="success"
                                                        onPress={handleVerify}
                                                        loading={isPending && actionType === "VERIFIED"}
                                                        disabled={isPending}
                                                >
                                                        Approve
                                                </Button>
                                        </View>
                                )}

                        </View>
                </ScrollView >
        )
}

export default DoctorDetials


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
        cedBox: {
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                width: "100%",
                height: 200,
                marginBottom: 12,
        },
        credentialUrl: {
                width: "99%",
                height: "98%",
                borderRadius: 20,
                objectFit: "cover",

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

        sectionTitle: {
                fontSize: 16,
                fontFamily: Fonts.heading,
                marginBottom: 10,
        },

        availabilityCard: {
                borderWidth: 1,
                borderRadius: 14,
                padding: 14,
                marginBottom: 10,
        },

        date: {
                fontSize: 14,
                fontFamily: Fonts.heading,
        },

        time: {
                fontSize: 13,
                marginTop: 4,
        },
        badge: {
                alignSelf: 'flex-start',
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 999,
                borderWidth: 1,
                marginTop: 6,
        },

        badgeText: {
                fontSize: 12,
                fontFamily: Fonts.heading,
        },

        buttonRow: {
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                gap: 10,
                marginTop: 16,
        },
        btnView: {
                flex: 1,
        }
})