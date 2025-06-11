import { Slot } from "expo-router";
import Toast from 'react-native-toast-message';
import { I18nManager } from 'react-native';
import { LovedHotelsProvider } from '@/hooks/LovedHotelsContext'; // ודאי שהנתיב נכון

if (I18nManager.isRTL) {
  I18nManager.allowRTL(false);
  I18nManager.forceRTL(false);
}

export default function Layout() {
  return (
    <LovedHotelsProvider>
      <Slot />
      <Toast />
    </LovedHotelsProvider>
  );
}




