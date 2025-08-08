// lib/notifications.ts
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * GLOBAL handler — modul yüklənən kimi təyin olunur (bir dəfə).
 * Bu TS problemlərdən qaçmaq üçün konkret tipi istifadə etmir,
 * sadəcə runtime-da düzgün davranışı təyin edir.
 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true, // 🔹 Yeni tələb olunan property
    shouldShowList: true,   // 🔹 Yeni tələb olunan property
  }),
});

export async function initNotifications(): Promise<boolean> {
  try {
    // Yalnız real cihazda bildiriş icazəsi soruş
    if (!Device.isDevice) return false;

    // Check existing permissions first
    const existing = await Notifications.getPermissionsAsync();
    if (existing.status !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') return false;
    }

    // Android üçün notification channel (bəzən lazım olur)
    if (Platform.OS === 'android') {
      try {
        // AndroidImportance dəyərinin tip problemi ola bilər -> use as any
        await Notifications.setNotificationChannelAsync('default', {
          name: 'Default',
          importance: (Notifications as any).AndroidImportance?.MAX ?? 5,
        } as any);
      } catch (e) {
        // kanal yaratma uğursuz olsa davam et
        console.warn('Could not create notification channel', e);
      }
    }

    return true;
  } catch (e) {
    console.warn('initNotifications error', e);
    return false;
  }
}

/**
 * Sənə lazım olan helper: vaxtlı bildiriş planla.
 * - seconds: gözləmə (default 5)
 * - əgər planlama xətası verərsə fallback olaraq dərhal göstərir
 */
export async function scheduleLocalNotification(
  title: string,
  body: string,
  seconds = 5
) {
  try {
    const ok = await initNotifications();
    if (!ok) {
      console.warn('Notifications not permitted or not device.');
      return;
    }

    // TypeScript tipləri ilə problem yaranırsa as any istifadə edirəm.
    const trigger = { seconds, repeats: false } as any;

    await Notifications.scheduleNotificationAsync({
      content: { title, body },
      trigger,
    } as any);
  } catch (err) {
    console.error('scheduleLocalNotification error, fallback to immediate', err);
    // fallback: dərhal bildiriş
    try {
      await Notifications.scheduleNotificationAsync({
        content: { title, body },
        trigger: null as any,
      } as any);
    } catch (e) {
      console.error('fallback immediate notification error', e);
    }
  }
}

export default Notifications;
