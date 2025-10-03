// Runtime config for the VibeX Unified Application
// For production, replace values with real Firebase / backend and set USE_DUMMY_AUTH = false
window.APP_CONFIG = window.APP_CONFIG || {
  USE_DUMMY_AUTH: true,
  // Firebase placeholders (if you want to integrate Firebase later)
  FIREBASE: {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
    projectId: "YOUR_FIREBASE_PROJECT_ID",
    storageBucket: "YOUR_FIREBASE_STORAGE_BUCKET",
    messagingSenderId: "YOUR_FIREBASE_MESSAGING_SENDER_ID",
    appId: "YOUR_FIREBASE_APP_ID"
  }
};
