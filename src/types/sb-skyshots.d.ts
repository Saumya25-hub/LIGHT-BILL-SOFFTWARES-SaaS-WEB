export interface SBSkyShotsOptions {
  container?: HTMLElement | null;
  avoid?: string[];
  respectReducedMotion?: boolean;
  [key: string]: unknown;
}

export interface SBSkyShotsApi {
  init: (opts?: SBSkyShotsOptions) => SBSkyShotsApi;
  destroy: () => void;
  setEnabled: (on: boolean) => void;
  isEnabled: () => boolean;
  setSound: (on: boolean) => void;
  setTheme: (theme: 'night' | 'day') => void;
  finale: () => void;
  launch: (x?: number, y?: number, opts?: Record<string, unknown>) => void;
}

declare global {
  interface Window {
    SBSkyShots?: SBSkyShotsApi;
  }
}

export {};
