/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE: string
  readonly VITE_VAPID_PUBLIC: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

