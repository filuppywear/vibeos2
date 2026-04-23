import https from 'node:https';

export interface SyncStatus {
  connected: boolean;
  state?: string;
  devices?: Array<{ id: string; name: string; connected: boolean }>;
  lastSync?: string;
  conflicts?: string[];
  error?: string;
}

export async function getSyncStatus(): Promise<SyncStatus> {
  const apiUrl = process.env['SYNCTHING_API_URL'];
  const apiKey = process.env['SYNCTHING_API_KEY'];

  if (!apiUrl || !apiKey) {
    return { connected: false, error: 'Syncthing not configured' };
  }

  try {
    const [connections, config] = await Promise.all([
      stFetch(apiUrl, apiKey, '/rest/system/connections'),
      stFetch(apiUrl, apiKey, '/rest/config/devices'),
    ]);

    const devices = Object.entries(connections.connections as Record<string, { connected: boolean }>)
      .map(([id, info]) => ({
        id,
        name: (config as Array<{ deviceID: string; name: string }>)
          .find((d) => d.deviceID === id)?.name ?? id.slice(0, 7),
        connected: info.connected,
      }));

    return {
      connected: true,
      devices,
      lastSync: new Date().toISOString(),
      conflicts: [],
    };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : 'Unknown error',
    };
  }
}

function stFetch(baseUrl: string, apiKey: string, path: string): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const url = new URL(path, baseUrl);
    const req = https.get(
      url,
      {
        headers: { 'X-API-Key': apiKey },
        // Syncthing uses self-signed cert on localhost — ok to skip verification locally
        rejectUnauthorized: false,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk: string) => (data += chunk));
        res.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch {
            reject(new Error('Invalid JSON from Syncthing'));
          }
        });
      },
    );
    req.on('error', reject);
    req.setTimeout(3000, () => {
      req.destroy();
      reject(new Error('Syncthing request timed out'));
    });
  });
}
