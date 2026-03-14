import { Capacitor } from '@capacitor/core';

//initialize Capacitor
const platform = Capacitor.getPlatform();
console.log(`Running on platform: ${platform}`);

//export for usein other scripts
window.CapacitorPlatform = platform;