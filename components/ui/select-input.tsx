import { Colors, Fonts } from "@/constants/theme";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { Modal, Pressable, StyleSheet, TouchableOpacity, View } from "react-native";
import { HelperText, Text, TextInput } from "react-native-paper";
import { useColorScheme } from "../../hooks/use-color-scheme";

interface Option {
  label: string;
  value: string;
}

interface SelectInputProps {
  name: string;
  control: any;
  label: string;
  options: Option[];
  rules?: any;
}

const SelectInput: React.FC<SelectInputProps> = ({ name, control, label, options, rules }) => {
  const [open, setOpen] = useState(false);
  const scheme = useColorScheme() ?? "light";
  const t = Colors[scheme];

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      defaultValue=""
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const selected = options.find((o) => o.value === value);
        return (
          <View style={styles.container}>
            <Pressable onPress={() => setOpen(true)}>
              <TextInput
                label={label}
                value={selected?.label ?? ""}
                mode="outlined"
                editable={false}
                pointerEvents="none"
                style={[styles.input, { backgroundColor: t.inputBg }]}
                outlineStyle={styles.outline}
                textColor={t.inputText}
                activeOutlineColor={t.inputActiveBorder}
                outlineColor={error ? Colors.danger : t.inputBorder}
                theme={{ colors: { onSurfaceVariant: t.inputLabel } }}
                right={<TextInput.Icon icon="chevron-down" color={t.inputLabel} />}
              />
            </Pressable>
            <HelperText type="error" visible={!!error}>
              {error?.message}
            </HelperText>

            <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
              <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
                <View style={[styles.sheet, { backgroundColor: t.inputBg }]}>
                  <Text style={[styles.sheetTitle, { color: t.title, fontFamily: Fonts.heading }]}>{label}</Text>
                  {options.map((opt) => (
                    <TouchableOpacity
                      key={opt.value}
                      style={[styles.option, value === opt.value && { backgroundColor: Colors.primary + "18" }]}
                      onPress={() => { onChange(opt.value); setOpen(false); }}
                    >
                      <Text style={[styles.optionText, { color: t.text, fontFamily: Fonts.body }, value === opt.value && { color: Colors.primary }]}>
                        {opt.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </Pressable>
            </Modal>
          </View>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  input: { fontFamily: Fonts.body },
  outline: { borderRadius: 10 },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  sheet: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
  },
  sheetTitle: { fontSize: 16, textAlign: "center", marginBottom: 12 },
  option: { paddingVertical: 14, paddingHorizontal: 8, borderRadius: 8, marginBottom: 2 },
  optionText: { fontSize: 15 },
});

export default SelectInput;
