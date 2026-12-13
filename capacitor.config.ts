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
  }
};

export default config;
