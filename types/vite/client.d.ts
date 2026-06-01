declare global {
  interface ImportMetaEnv {
    readonly MODE: string;
    readonly DEV: boolean;
    readonly PROD: boolean;
    // add more env variables if your project uses them
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
}

export {};
