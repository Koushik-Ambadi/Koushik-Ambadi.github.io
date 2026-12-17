/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_ANALYTICS_GOATCOUNTER_ENDPOINT?: string;
  readonly PUBLIC_ANALYTICS_CF_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
