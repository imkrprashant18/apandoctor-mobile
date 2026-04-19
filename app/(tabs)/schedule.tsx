import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import Button from '@/components/ui/button';
import { DOCTORSSERVICES, ScheduleInput } from '@/config/doctors';
import { Colors, Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { formatDate, formatTime } from '@/utils/date-time';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useToast } from 'expo-toast';
import React, { useState } from 'react';
import { Control, Controller, useForm } from 'react-hook-form';
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Schedule() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();
  const toast = useToast();
  const [showModal, setShowModal] = useState(false);


  const { mutate: addSchedule, isPending } = DOCTORSSERVICES.useAddDoctorSchedule();

  const { data: schedules, isPending: isGetSchedulePending } = DOCTORSSERVICES.useGetDoctorSchedule();


  const { control, handleSubmit, reset } = useForm<ScheduleInput>({
    defaultValues: { startTime: '', endTime: '' },
  });

  const closeModal = () => { setShowModal(false); reset(); };

  const onSubmit = (data: ScheduleInput) => {
    addSchedule(data, {
      onSuccess: (res: { message?: string }) => {
        toast.show(res?.message ?? 'Schedule added successfully');
        closeModal();
      },
      onError: (err: Error & { response?: { message?: string } }) => {
        toast.show(err?.response?.message ?? 'Failed to add schedule');
      },
    });
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <ThemedText style={styles.title}>Schedule</ThemedText>
          <Button variant="primary" icon="plus" onPress={() => setShowModal(true)}>
            Add {schedules?.length}
          </Button>
        </View>

        {isGetSchedulePending ? (
          <ThemedText>Loading...</ThemedText>
        ) : schedules?.data?.length ? (
          schedules.data.map((item: any) => {
            const start = new Date(item.startTime);
            const end = new Date(item.endTime);
            return (
              <View
                key={item.id}
                style={[
                  scheduleStyles.card,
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
                <View style={scheduleStyles.row}>
                  <Ionicons name="calendar-outline" size={18} color={theme.subtitle} />
                  <ThemedText style={scheduleStyles.date}>
                    {formatDate(start)}
                  </ThemedText>
                </View>

                <View style={scheduleStyles.row}>
                  <Ionicons name="time-outline" size={18} color={theme.subtitle} />
                  <ThemedText style={scheduleStyles.time}>
                    {formatTime(start)} - {formatTime(end)}
                  </ThemedText>
                </View>

                <View style={scheduleStyles.status}>
                  <ThemedText
                    style={{
                      color:
                        item.status === 'AVAILABLE'
                          ? '#22c55e'
                          : '#ef4444',
                      fontSize: 12,
                    }}
                  >
                    {item.status}
                  </ThemedText>
                </View>
              </View>
            );
          })
        ) : (
          <View
            style={[
              styles.empty,
              {
                backgroundColor: isDark
                  ? 'rgba(255,255,255,0.03)'
                  : '#FFFFFF',
                borderColor: isDark
                  ? 'rgba(255,255,255,0.05)'
                  : '#F0F0F0',
              },
            ]}
          >
            <Ionicons name="time-outline" size={48} color={theme.subtitle} />
            <ThemedText style={[styles.emptyText, { color: theme.subtitle }]}>
              No schedule yet
            </ThemedText>
          </View>
        )}
      </ScrollView>


      <Modal visible={showModal} transparent animationType="slide" onRequestClose={closeModal}>
        <Pressable style={styles.overlay} onPress={closeModal}>
          <Pressable style={[styles.sheet, { backgroundColor: theme.background }]} onPress={() => { }}>
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: theme.title, fontFamily: Fonts.heading }]}>
                Add Schedule
              </Text>
              <TouchableOpacity onPress={closeModal}>
                <Ionicons name="close" size={22} color={theme.subtitle} />
              </TouchableOpacity>
            </View>

            <DateTimeField
              control={control}
              name="startTime"
              label="Start Time"
              rules={{ required: 'Start time is required' }}
              theme={theme}
            />

            <DateTimeField
              control={control}
              name="endTime"
              label="End Time"
              rules={{ required: 'End time is required' }}
              theme={theme}
            />

            <Button
              variant="primary"
              fullWidth
              onPress={handleSubmit(onSubmit)}
              loading={isPending}
              disabled={isPending}
              style={{ marginTop: 8 }}
            >
              Save Schedule
            </Button>
          </Pressable>
        </Pressable>
      </Modal>
    </ThemedView>
  );
}

// Reusable datetime field with date + time picker
function DateTimeField({
  control,
  name,
  label,
  rules,
  theme,
}: {
  control: Control<ScheduleInput>;
  name: keyof ScheduleInput;
  label: string;
  rules?: object;
  theme: typeof Colors.light;
}) {
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const format = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString('en-US', {
      month: 'short', day: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={fieldStyles.container}>
          <Pressable onPress={() => setShowDate(true)}>
            <TextInput
              label={label}
              value={value ? format(value) : ''}
              mode="outlined"
              editable={false}
              pointerEvents="none"
              style={[fieldStyles.input, { backgroundColor: theme.inputBg }]}
              outlineStyle={fieldStyles.outline}
              textColor={theme.inputText}
              activeOutlineColor={theme.inputActiveBorder}
              outlineColor={error ? Colors.danger : theme.inputBorder}
              theme={{ colors: { onSurfaceVariant: theme.inputLabel } }}
              right={<TextInput.Icon icon="clock-outline" color={theme.inputLabel} />}
            />
          </Pressable>
          <HelperText type="error" visible={!!error}>{error?.message}</HelperText>

          {showDate && (
            <DateTimePicker
              value={value ? new Date(value) : new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, date) => {
                setShowDate(Platform.OS === 'ios');
                if (date) {
                  const base = value ? new Date(value) : new Date();
                  date.setHours(base.getHours(), base.getMinutes());
                  onChange(date.toISOString());
                  if (Platform.OS !== 'ios') setShowTime(true);
                }
              }}
            />
          )}
          {showTime && (
            <DateTimePicker
              value={value ? new Date(value) : new Date()}
              mode="time"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(_, date) => {
                setShowTime(false);
                if (date) onChange(date.toISOString());
              }}
            />
          )}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 28, fontFamily: Fonts.heading },
  empty: { borderRadius: 20, padding: 40, borderWidth: 1, alignItems: 'center', gap: 12 },
  emptyText: { fontSize: 14, fontFamily: Fonts.body },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sheetTitle: { fontSize: 18 },
});

const fieldStyles = StyleSheet.create({
  container: { marginBottom: 14 },
  input: { fontFamily: Fonts.body },
  outline: { borderRadius: 10 },
});




const scheduleStyles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  date: { fontSize: 14 },
  time: { fontSize: 16, fontFamily: Fonts.heading },
  status: {
    marginTop: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(34,197,94,0.1)',
  },
});