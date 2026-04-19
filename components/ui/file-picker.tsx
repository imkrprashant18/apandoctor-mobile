import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { ActionSheetIOS, Alert, Image, Modal, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Colors, Fonts } from "../../constants/theme";
import { useColorScheme } from "../../hooks/use-color-scheme";

interface FilePickerProps {
        onFileSelect: (uri: string) => void;
        placeholder?: string;
        selectedFile?: string;
        variant?: "default" | "error";
}

const FilePicker: React.FC<FilePickerProps> = ({
        onFileSelect,
        placeholder = "Select Profile Picture",
        selectedFile,
        variant = "default",
}) => {
        const [showOptions, setShowOptions] = useState(false);
        const scheme = useColorScheme() ?? "light";
        const C = Colors[scheme];

        const showImagePicker = () => {
                if (Platform.OS === "ios") {
                        ActionSheetIOS.showActionSheetWithOptions(
                                { options: ["Cancel", "Take Photo", "Choose from Library"], cancelButtonIndex: 0 },
                                (buttonIndex) => {
                                        if (buttonIndex === 1) openCamera();
                                        else if (buttonIndex === 2) openGallery();
                                }
                        );
                } else {
                        setShowOptions(true);
                }
        };

        const openCamera = async () => {
                const { status } = await ImagePicker.requestCameraPermissionsAsync();
                if (status !== "granted") {
                        Alert.alert("Permission needed", "Please grant camera permissions to take a photo.");
                        return;
                }
                const result = await ImagePicker.launchCameraAsync({
                        mediaTypes: 'images',
                        allowsEditing: true,
                        aspect: [1, 1],
                        quality: 0.8,
                });
                if (!result.canceled && result.assets[0]) onFileSelect(result.assets[0].uri);
                setShowOptions(false);
        };

        const openGallery = async () => {
                const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (status !== "granted") {
                        Alert.alert("Permission needed", "Please grant gallery permissions to select a photo.");
                        return;
                }
                const result = await ImagePicker.launchImageLibraryAsync({
                        mediaTypes: 'images',
                        allowsEditing: true,
                        aspect: [1, 1],
                        quality: 0.8,
                });
                if (!result.canceled && result.assets[0]) onFileSelect(result.assets[0].uri);
                setShowOptions(false);
        };

        return (
                <View style={styles.mainContainer}>
                        <View style={styles.profileSection}>
                                <View style={styles.avatarContainer}>
                                        {selectedFile ? (
                                                <Image
                                                        source={{ uri: selectedFile }}
                                                        style={[styles.avatar, { borderColor: C.tint }]}
                                                />
                                        ) : (
                                                <View style={[styles.avatarPlaceholder, { backgroundColor: C.inputBg, borderColor: C.inputBorder }]}>
                                                        <Ionicons name="person" size={40} color={C.icon} />
                                                </View>
                                        )}
                                        <Pressable style={[styles.cameraButton, { backgroundColor: C.tint, borderColor: C.background }]} onPress={showImagePicker}>
                                                <Ionicons name="camera" size={16} color={C.primaryBtnText} />
                                        </Pressable>
                                </View>
                                <Text style={[styles.uploadText, { color: C.subtitle, fontFamily: Fonts.body }]}>
                                        {selectedFile ? "Tap to change photo" : "Add profile photo"}
                                </Text>
                        </View>

                        {/* Android Options Modal */}
                        <Modal
                                visible={showOptions}
                                transparent
                                animationType="slide"
                                onRequestClose={() => setShowOptions(false)}
                        >
                                <View style={styles.modalOverlay}>
                                        <View style={[styles.optionsContainer, { backgroundColor: C.background }]}>
                                                <Text style={[styles.modalTitle, { color: C.title, fontFamily: Fonts.heading }]}>Select Photo</Text>

                                                <TouchableOpacity style={styles.option} onPress={openCamera}>
                                                        <Ionicons name="camera" size={24} color={C.tint} />
                                                        <Text style={[styles.optionText, { color: C.text, fontFamily: Fonts.body }]}>Take Photo</Text>
                                                </TouchableOpacity>

                                                <TouchableOpacity style={styles.option} onPress={openGallery}>
                                                        <Ionicons name="images" size={24} color={C.tint} />
                                                        <Text style={[styles.optionText, { color: C.text, fontFamily: Fonts.body }]}>Choose from Gallery</Text>
                                                </TouchableOpacity>

                                                <TouchableOpacity
                                                        style={[styles.option, styles.cancelOption, { backgroundColor: C.inputBg }]}
                                                        onPress={() => setShowOptions(false)}
                                                >
                                                        <Text style={[styles.cancelText, { color: C.text }]}>Cancel</Text>
                                                </TouchableOpacity>
                                        </View>
                                </View>
                        </Modal>
                </View>
        );
};

const styles = StyleSheet.create({
        mainContainer: {
                marginVertical: 16,
        },
        profileSection: {
                alignItems: "center",
                paddingVertical: 16,
        },
        avatarContainer: {
                position: "relative",
                marginBottom: 8,
        },
        avatar: {
                width: 120,
                height: 120,
                borderRadius: 60,
                borderWidth: 3,
        },
        avatarPlaceholder: {
                width: 120,
                height: 120,
                borderRadius: 60,
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 2,
                borderStyle: "dashed",
        },
        cameraButton: {
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 36,
                height: 36,
                borderRadius: 18,
                justifyContent: "center",
                alignItems: "center",
                borderWidth: 3,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                elevation: 5,
        },
        uploadText: {
                fontSize: 14,
                textAlign: "center",
        },
        modalOverlay: {
                flex: 1,
                backgroundColor: "rgba(0,0,0,0.5)",
                justifyContent: "flex-end",
        },
        optionsContainer: {
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
                paddingVertical: 16,
                paddingHorizontal: 12,
        },
        modalTitle: {
                fontSize: 18,
                fontWeight: "600",
                textAlign: "center",
                marginBottom: 16,
        },
        option: {
                flexDirection: "row",
                alignItems: "center",
                paddingVertical: 12,
                paddingHorizontal: 8,
                borderRadius: 10,
                marginBottom: 4,
        },
        optionText: {
                fontSize: 16,
                marginLeft: 8,
        },
        cancelOption: {
                justifyContent: "center",
                marginTop: 8,
        },
        cancelText: {
                fontSize: 16,
                fontWeight: "600",
        },
});

export default FilePicker;
