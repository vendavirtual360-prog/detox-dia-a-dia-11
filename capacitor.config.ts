import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.b9e6b9e6fa23404aba7cc918e731942d',
  appName: 'Detox Perfeito 21',
  webDir: 'dist',
  server: {
    url: 'https://b9e6b9e6-fa23-404a-ba7c-c918e731942d.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    LocalNotifications: {
      smallIcon: "ic_stat_icon_config_sample",
      iconColor: "#488AFF",
      sound: "beep.wav",
    },
  },
};

export default config;