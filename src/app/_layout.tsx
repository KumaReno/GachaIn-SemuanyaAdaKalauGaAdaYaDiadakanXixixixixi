import { useEffect, useRef } from 'react';
import { DarkTheme, DefaultTheme, router, Stack, ThemeProvider } from 'expo-router';
import { Platform, useColorScheme } from 'react-native';
import * as Notifications from 'expo-notifications';
import * as SplashScreen from 'expo-splash-screen';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { getGachaNotificationUrl } from '../services/notificationService';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <RootNavigator />
      </ThemeProvider>
    </AuthProvider>
  );
}

function RootNavigator() {
  const { user, isLoading } = useAuth();
  const isAuthenticated = Boolean(user && !user.is_anonymous);
  const pendingDestination = useRef<"/gacha/cat" | "/gacha/gokil" | "/gacha/food" | "/gacha/mc" | null>(null);
  const handledNotificationId = useRef<string | null>(null);

  useEffect(() => {
    if (Platform.OS === 'web') return;

    const openNotificationDestination = (notification: Notifications.Notification) => {
      if (handledNotificationId.current === notification.request.identifier) return;
      handledNotificationId.current = notification.request.identifier;

      const destination = getGachaNotificationUrl(notification.request.content.data ?? {});
      if (!destination) {
        console.warn('[Notifications] Mengabaikan tujuan notifikasi yang tidak dikenal.');
        Notifications.clearLastNotificationResponse();
        return;
      }

      if (isAuthenticated) {
        router.push(destination);
      } else {
        pendingDestination.current = destination;
      }
      Notifications.clearLastNotificationResponse();
    };

    if (isAuthenticated && pendingDestination.current) {
      router.push(pendingDestination.current);
      pendingDestination.current = null;
    }

    const responseSubscription = Notifications.addNotificationResponseReceivedListener((response) => {
      openNotificationDestination(response.notification);
    });
    const lastResponse = Notifications.getLastNotificationResponse();
    if (lastResponse?.notification) {
      openNotificationDestination(lastResponse.notification);
    }

    return () => responseSubscription.remove();
  }, [isAuthenticated]);

  useEffect(() => {
    if (isLoading || Platform.OS === 'web') return;

    SplashScreen.hideAsync().catch((cause: unknown) => {
      console.warn('[Auth] Gagal menyembunyikan splash screen:', cause);
    });
  }, [isLoading]);

  if (isLoading) return null;

  return (
    <Stack>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="account" options={{ headerShown: false }} />
        <Stack.Screen name="gacha/cat" options={{ headerShown: false }} />
        <Stack.Screen name="gacha/gokil" options={{ headerShown: false }} />
        <Stack.Screen name="gacha/food" options={{ headerShown: false }} />
        <Stack.Screen name="gacha/mc" options={{ headerShown: false }} />
      </Stack.Protected>

      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="auth" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}
