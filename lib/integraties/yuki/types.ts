// Yuki SOAP API responses worden in milestone 6 uitgewerkt.
// Voor nu enkel placeholder types voor de adapter.

export type YukiCredentials = {
  accessKey: string;
  administrationId?: string;
};

export type YukiClientOptions = {
  baseUrl?: string;
  rateLimitPerSecond?: number;
};
