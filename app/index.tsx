import { Drawer } from 'expo-router/drawer';

export default function AppLayout() {
  return (
    <Drawer
      screenOptions={{
        headerTitleAlign: 'center',
        drawerType: 'slide',
      }}
    >
      <Drawer.Screen name="home/index" options={{ drawerLabel: '🏠 Ana Səhifə', title: 'SmartLife+' }} />
      <Drawer.Screen name="profile/index" options={{ drawerLabel: '👤 Profil' }} />
      <Drawer.Screen name="settings/index" options={{ drawerLabel: '⚙️ Ayarlar' }} />
    </Drawer>
  );
}
