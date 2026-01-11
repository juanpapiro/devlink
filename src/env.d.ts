interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY: string;
  readonly VITE_FIREBASE_API_AUTH_DOMAIN: string;
  readonly VITE_FIREBASE_API_PROJECT_ID: string;
  readonly VITE_FIREBASE_API_STORAGE_BUCKET: string;
  readonly VITE_FIREBASE_API_MESSASGIN_SENDER_API: string;
  readonly VITE_FIREBASE_API_APP_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}