import React, { useEffect, useMemo, useState } from "react";
import {
        ActivityIndicator,
        FlatList,
        StyleSheet,
        TextInput,
        View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DoctorCard from "@/components/card/doctor-card";
import { ThemedText } from "@/components/themed-text";

import { useGetAllDoctors } from "@/config/patients/get-dcotors";
import { Fonts } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { debounce } from "@/hooks/use-debounce";
import AuthLayout from "@/screens/auth/AuthLayout";


const DoctorsPage = () => {
        const colorScheme = useColorScheme() ?? "light";
        const [search, setSearch] = useState("");
        const [debouncedSearch, setDebouncedSearch] = useState("");

        const {
                data,
                isLoading,
                fetchNextPage,
                hasNextPage,
                isFetchingNextPage,
        } = useGetAllDoctors();


        const debouncedSetSearch = useMemo(
                () =>
                        debounce((value: string) => {
                                setDebouncedSearch(value);
                        }, 300),
                []
        );

        useEffect(() => {
                return () => {
                        debouncedSetSearch.cancel();
                };
        }, [debouncedSetSearch]);

        const doctors = useMemo(() => {
                return data?.pages.flatMap((page) => page.data.data) ?? [];
        }, [data]);

        const filteredDoctors = useMemo(() => {
                return doctors.filter((doc) =>
                        doc.name.toLowerCase().includes(debouncedSearch.toLowerCase())
                );
        }, [debouncedSearch, doctors]);

        if (isLoading) {
                return (
                        <View style={styles.loader}>
                                <ActivityIndicator size="large" />
                        </View>
                );
        }

        return (
                <AuthLayout>
                        <SafeAreaView style={{ flex: 1 }}>
                                <View style={styles.container}>

                                        <View
                                                style={[
                                                        styles.searchContainer,
                                                        {
                                                                backgroundColor:
                                                                        colorScheme === "dark" ? "#1c1c1e" : "#f1f1f1",
                                                        },
                                                ]}
                                        >
                                                <TextInput
                                                        placeholder="Search doctors..."
                                                        placeholderTextColor="#999"
                                                        value={search}
                                                        onChangeText={(text) => {
                                                                setSearch(text);
                                                                debouncedSetSearch(text);
                                                        }}
                                                        style={[
                                                                styles.input,
                                                                {
                                                                        color: colorScheme === "dark" ? "#fff" : "#000",
                                                                },
                                                        ]}
                                                />
                                        </View>

                                        <FlatList
                                                data={filteredDoctors}
                                                keyExtractor={(item) => item.id}
                                                showsVerticalScrollIndicator={false}
                                                contentContainerStyle={{ paddingBottom: 20 }}
                                                renderItem={({ item }) => (
                                                        <View style={styles.cardWrapper}>
                                                                <DoctorCard doctor={item} />
                                                        </View>
                                                )}
                                                ListEmptyComponent={
                                                        <View style={styles.emptyContainer}>
                                                                <ThemedText>No doctors found
                                                                </ThemedText>
                                                        </View>
                                                }
                                                onEndReached={() => {
                                                        if (hasNextPage) fetchNextPage();
                                                }}
                                                onEndReachedThreshold={0.4}
                                                ListFooterComponent={
                                                        isFetchingNextPage ? (
                                                                <ActivityIndicator style={{ marginVertical: 16 }} />
                                                        ) : null
                                                }
                                        />
                                </View>
                        </SafeAreaView>
                </AuthLayout>
        );
};

export default DoctorsPage;

const styles = StyleSheet.create({
        container: {
                flex: 1,
                paddingHorizontal: 16,
                paddingTop: 10,
        },

        title: {
                fontSize: 28,
                fontFamily: Fonts.heading,
                marginBottom: 12,
        },

        searchContainer: {
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 10,
                marginBottom: 12,
        },

        input: {
                fontSize: 16,
                fontFamily: Fonts.body,
        },

        cardWrapper: {
                marginBottom: 12,
        },

        emptyContainer: {
                marginTop: 40,
                alignItems: "center",
        },

        loader: {
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
        },
});