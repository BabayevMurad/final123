// app/_layout.tsx
import '../lib/notifications'; // <<< buranı əlavə etim — modul yüklənir və handler təyin olunur
import { Slot } from 'expo-router';
import { ThemeProvider } from '../lib/context/ThemeContext';
import { UserProvider } from '../lib/context/UserContext';

export default function Layout() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Slot />
      </UserProvider>
    </ThemeProvider>
  );
}
