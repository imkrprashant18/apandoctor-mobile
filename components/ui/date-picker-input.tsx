import DateTimePicker from "@react-native-community/datetimepicker";
import React, { useState } from "react";
import { Controller } from "react-hook-form";
import { Platform, Pressable, StyleSheet, View } from "react-native";
import { HelperText, TextInput } from "react-native-paper";
import { Colors, Fonts } from "../../constants/theme";
import { useColorScheme } from "../../hooks/use-color-scheme";

interface DatePickerInputProps {
  name: string;
  control: any;
  label: string;
  rules?: any;
}

const DatePickerInput: React.FC<DatePickerInputProps> = ({ name, control, label, rules }) => {
  const [show, setShow] = useState(false);
  const scheme = useColorScheme() ?? "light";
  const t = Colors[scheme];

  const format = (date: Date) =>
    date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      defaultValue={null}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={styles.container}>
          <Pressable onPress={() => setShow(true)}>
            <TextInput
              label={label}
              value={value ? format(new Date(value)) : ""}
              mode="outlined"
              editable={false}
              pointerEvents="none"
              style={[styles.input, { backgroundColor: t.inputBg }]}
              outlineStyle={styles.outline}
              textColor={t.inputText}
              activeOutlineColor={t.inputActiveBorder}
              outlineColor={error ? Colors.danger : t.inputBorder}
              theme={{ colors: { onSurfaceVariant: t.inputLabel } }}
              right={<TextInput.Icon icon="calendar" color={t.inputLabel} />}
            />
          </Pressable>
          <HelperText type="error" visible={!!error}>
            {error?.message}
          </HelperText>

          {show && (
            <DateTimePicker
              value={value ? new Date(value) : new Date(2000, 0, 1)}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              maximumDate={new Date()}
              onChange={(_, date) => {
                setShow(Platform.OS === "ios");
                if (date) onChange(date.toISOString());
              }}
            />
          )}
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  input: { fontFamily: Fonts.body },
  outline: { borderRadius: 10 },
});

export default DatePickerInput;
