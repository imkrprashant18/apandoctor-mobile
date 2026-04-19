import { Colors, Fonts } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Action = {
	label: string;
	onPress: () => void;
	variant?: "primary" | "secondary";
};

type AppModalProps = {
	visible: boolean;
	title?: string;
	description?: string;
	actions?: Action[];
	onClose?: () => void;
};

const AppModal = ({
	visible,
	title,
	description,
	actions = [],
	onClose,
}: AppModalProps) => {
	const scheme = useColorScheme();
	const isDark = scheme === "dark";
	const t = isDark ? Colors.dark : Colors.light;

	const styles = getStyles(isDark, t);

	return (
		<Modal
			transparent
			visible={visible}
			animationType="fade"
			onRequestClose={onClose}
		>
			<View style={styles.overlay}>
				<View style={styles.container}>
					{title && <Text style={styles.title}>{title}</Text>}

					{description && (
						<Text style={styles.description}>{description}</Text>
					)}

					<View style={styles.actions}>
						{actions.map((action, index) => (
							<TouchableOpacity
								key={index}
								style={[
									styles.button,
									action.variant === "primary" && styles.primaryButton,
								]}
								onPress={action.onPress}
							>
								<Text
									style={[
										styles.buttonText,
										action.variant === "primary" && styles.primaryText,
									]}
								>
									{action.label}
								</Text>
							</TouchableOpacity>
						))}
					</View>

					{onClose && (
						<TouchableOpacity onPress={onClose}>
							<Text style={styles.closeText}>Close</Text>
						</TouchableOpacity>
					)}
				</View>
			</View>
		</Modal>
	);
};

export default AppModal;

const getStyles = (isDark: boolean, t: typeof Colors.light) =>
	StyleSheet.create({
		overlay: {
			flex: 1,
			backgroundColor: "rgba(0,0,0,0.5)",
			justifyContent: "center",
			alignItems: "center",
		},
		container: {
			width: "85%",
			padding: 20,
			borderRadius: 16,
			backgroundColor: t.background,
			elevation: 10,
		},
		title: {
			fontSize: 18,
			fontFamily: Fonts.heading,
			marginBottom: 10,
			color: t.title,
		},
		description: {
			fontSize: 14,
			fontFamily: Fonts.body,
			marginBottom: 20,
			color: t.subtitle,
		},
		actions: {
			flexDirection: "row",
			justifyContent: "flex-end",
			gap: 10,
		},
		button: {
			paddingVertical: 10,
			paddingHorizontal: 14,
			borderRadius: 8,
			backgroundColor: Colors.muted,
		},
		primaryButton: {
			backgroundColor: t.primaryBtnBg,
		},
		buttonText: {
			fontFamily: Fonts.body,
			color: t.text,
		},
		primaryText: {
			fontFamily: Fonts.heading,
			color: t.primaryBtnText,
		},
		closeText: {
			marginTop: 10,
			textAlign: "right",
			fontFamily: Fonts.body,
			color: t.helpText,
		},
	});
