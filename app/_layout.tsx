import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { removeAccessToken } from '@/utils/storage';
import { Jost_600SemiBold } from '@expo-google-fonts/jost';
import { Nunito_500Medium } from '@expo-google-fonts/nunito';
import { Outfit_400Regular } from '@expo-google-fonts/outfit';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ToastProvider } from "expo-toast";
import { PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';

const HTTP_UNAUTHENTICATED = 401;
const HTTP_FORBIDDEN = 403;

function handleGlobalQueryError(error: unknown): void {
  const status = (error as { response?: { status?: number } })?.response?.status;

  if (status === HTTP_UNAUTHENTICATED || status === HTTP_FORBIDDEN) {
    removeAccessToken();
  }
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, staleTime: 1000 * 60,
    },

  },
  queryCache: new QueryCache({ onError: handleGlobalQueryError }),
  mutationCache: new MutationCache({ onError: handleGlobalQueryError }),

});

export default function RootLayout() {
  const colorScheme = useColorScheme() ?? "light";

  const [fontsLoaded] = useFonts({
    'AllRoundGothic-Medium': Nunito_500Medium,
    'FuturaNext-DemiBold': Jost_600SemiBold,
    'FuturaNext-Book': Outfit_400Regular,
  });

  if (!fontsLoaded) return null;

  const theme = colorScheme === 'dark'
    ? { ...DarkTheme, colors: { ...DarkTheme.colors, background: Colors.dark.background, text: Colors.dark.text } }
    : { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: Colors.light.background, text: Colors.light.text } };

  const isDark = colorScheme === "dark";
  return (
    <ThemeProvider value={theme}>
      <QueryClientProvider client={queryClient} >
        <PaperProvider>
          <ToastProvider>

            <Stack>
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="SignUp" options={{ headerShown: false, gestureEnabled: false }} />
              <Stack.Screen name="Login" options={{ headerShown: false, gestureEnabled: false }} />
              <Stack.Screen name="VerifyOtp" options={{ headerShown: false, gestureEnabled: false }} />
              <Stack.Screen name="patients" options={{ headerShown: false }} />
              <Stack.Screen name="doctors" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false, gestureEnabled: false }} />
              <Stack.Screen
                name="doctorsDetials/[id]"
                options={{
                  headerShown: true,
                  headerStyle: {
                    backgroundColor: Colors.primary,
                  },
                  title: 'Doctor Details',

                }}
              />
              <Stack.Screen
                name="patients/doctorsDetials/[id]"
                options={{
                  headerShown: true,
                  headerStyle: {
                    backgroundColor: Colors.primary,
                  },
                  title: 'Doctor Details',

                }}
              />
            </Stack>
          </ToastProvider>
          <StatusBar
            style={isDark ? "light" : "dark"}
            backgroundColor={theme.colors.background}
          />
        </PaperProvider>
      </QueryClientProvider>
    </ThemeProvider >
  );
}
