// Shared API types between backend and frontend

export interface HealthResponse {
  status: 'ok' | 'degraded';
  version: string;
  uptime: number;
  db: 'ok' | 'error';
  redis: 'ok' | 'error';
}

export interface SyncDevice {
  id: string;
  name: string;
  connected: boolean;
}

export interface SyncStatusResponse {
  connected: boolean;
  state?: string;
  devices?: SyncDevice[];
  lastSync?: string;
  conflicts?: string[];
  error?: string;
}

export interface ApiError {
  error: string;
  statusCode?: number;
}

// Shell form factor — detected client-side, can be overridden by user
export type ShellType = 'auto' | 'mobile' | 'tablet' | 'desktop';

export interface UserPreferences {
  shell: ShellType;
  theme: 'dark' | 'light';
  fontSize: number;
}
