import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.anushka.chatpro',
  appName: 'ChatPro',
  webDir: 'dist',
  server: {
    url: 'https://chat-ay.vercel.app/',
    cleartext: true
  },
  android: {
    allowMixedContent: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: "#18181b",
      androidScaleType: "CENTER_CROP",
      showSpinner: true,
      spinnerColor: "#D4FF3F"
    }
  }
};

export default config;
