import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import {
        StyleSheet,
        Text,
        TouchableOpacity,
        View,
} from "react-native";

type Slot = {
        startTime: string;
        endTime: string;
        formatted: string;
        isBooked?: boolean;
};

type Day = {
        date: string;
        displayDate: string;
        slots: Slot[];
        availableSlots: number;
};

type Doctor = {
        name: string;
        specialty: string;
        opdFee: number;
};

interface Props {
        doctor?: Doctor;
        days?: Day[];
        selectedSlot?: string;
        onSelectSlot?: (slot: Slot) => void;
}

/* -------------------------------
   HELPERS
-------------------------------- */
const formatTime = (iso: string) => {
        const date = new Date(iso);
        return date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
        });
};

/* -------------------------------
   COMPONENT
-------------------------------- */
const DoctorSlotsCard = ({
        doctor,
        days = [],
        selectedSlot,
        onSelectSlot,
}: Props) => {
        const scheme = useColorScheme() ?? "light";
        const theme = Colors[scheme];


        return (
                <View
                        style={[
                                styles.card,
                                {
                                        backgroundColor: theme.background,
                                        borderColor: theme.inputBorder,
                                },
                        ]}
                >
                        {/* DOCTOR HEADER */}
                        {doctor && (
                                <View style={styles.header}>
                                        <Text style={[styles.name, { color: theme.title }]}>
                                                {doctor.name}
                                        </Text>

                                        <Text style={[styles.specialty, { color: theme.subtitle }]}>
                                                {doctor.specialty}
                                        </Text>

                                        <Text style={[styles.fee, { color: theme.primaryBtnBg }]}>
                                                Rs. {doctor.opdFee}
                                        </Text>
                                </View>
                        )}

                        {/* DAYS */}
                        {Array.isArray(days) && days.length > 0 ? (
                                days.map((day, index) => (
                                        <View key={index} style={styles.dayBlock}>
                                                {/* DATE */}
                                                <View style={styles.dayHeader}>
                                                        <Text style={[styles.date, { color: theme.title }]}>
                                                                {day.displayDate}
                                                        </Text>

                                                        <Text style={[styles.available, { color: theme.statLabel }]}>
                                                                {day.availableSlots} slots available
                                                        </Text>
                                                </View>

                                                {/* SLOTS */}
                                                <View style={styles.slotContainer}>
                                                        {day.slots.length === 0 ? (
                                                                <Text style={{ color: theme.badgeText }}>
                                                                        No slots
                                                                </Text>
                                                        ) : (
                                                                day.slots.map((slot, i) => {
                                                                        const isSelected = selectedSlot === slot.startTime && slot.endTime;

                                                                        return (
                                                                                <TouchableOpacity
                                                                                        key={i}
                                                                                        disabled={slot.isBooked}
                                                                                        onPress={() => onSelectSlot?.(slot)}
                                                                                        style={[
                                                                                                styles.slot,
                                                                                                {
                                                                                                        borderColor: theme.inputBorder,
                                                                                                        backgroundColor: theme.secondaryBtnBg,
                                                                                                },
                                                                                                isSelected && {
                                                                                                        backgroundColor: theme.primaryBtnBg,
                                                                                                        borderColor: theme.primaryBtnBg,
                                                                                                },
                                                                                                slot.isBooked && {
                                                                                                        backgroundColor: theme.badgeBg,
                                                                                                },
                                                                                        ]}
                                                                                >
                                                                                        <Text
                                                                                                style={[
                                                                                                        styles.slotText,
                                                                                                        { color: theme.inputText },
                                                                                                        isSelected && {
                                                                                                                color: theme.primaryBtnText,
                                                                                                                fontWeight: "600",
                                                                                                        },
                                                                                                        slot.isBooked && {
                                                                                                                color: theme.badgeText,
                                                                                                        },
                                                                                                ]}
                                                                                        >
                                                                                                {slot.formatted}
                                                                                        </Text>
                                                                                </TouchableOpacity>
                                                                        );
                                                                })
                                                        )}
                                                </View>
                                        </View>
                                ))
                        ) : (
                                <Text style={{ color: theme.badgeText }}>
                                        No availability found
                                </Text>
                        )}
                </View>
        );
};

export default DoctorSlotsCard;

/* -------------------------------
   STYLES
-------------------------------- */
const styles = StyleSheet.create({
        card: {
                borderRadius: 16,
                padding: 16,
                marginTop: 16,
                borderWidth: 1,
        },

        header: {
                marginBottom: 12,
        },

        name: {
                fontSize: 18,
                fontWeight: "700",
        },

        specialty: {
                fontSize: 14,
                marginTop: 2,
        },

        fee: {
                marginTop: 6,
                fontSize: 14,
                fontWeight: "600",
        },

        dayBlock: {
                marginTop: 12,
        },

        dayHeader: {
                marginBottom: 8,
        },

        date: {
                fontSize: 15,
                fontWeight: "600",
        },

        available: {
                fontSize: 12,
                marginTop: 2,
        },

        slotContainer: {
                flexDirection: "row",
                flexWrap: "wrap",
        },

        slot: {
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 10,
                borderWidth: 1,
                marginRight: 8,
                marginBottom: 8,
        },

        slotText: {
                fontSize: 13,
        },
});