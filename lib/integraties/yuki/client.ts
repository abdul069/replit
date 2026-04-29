import type { YukiClientOptions, YukiCredentials } from "./types";

/**
 * Yuki SOAP API client.
 * Wordt volledig uitgewerkt in milestone 6 (Yuki integratie).
 *
 * Endpoint: https://api.yukiworks.be/ws/Accounting.asmx
 * Methods: GLAccountList, GLTransactions, Contacts, Subscriptions
 */
export class YukiClient {
  private readonly credentials: YukiCredentials;
  private readonly baseUrl: string;

  constructor(credentials: YukiCredentials, options: YukiClientOptions = {}) {
    this.credentials = credentials;
    this.baseUrl =
      options.baseUrl ??
      process.env.YUKI_API_BASE_URL ??
      "https://api.yukiworks.be/ws";
  }

  getEndpoint(service: string): string {
    return `${this.baseUrl}/${service}.asmx`;
  }

  hasAccessKey(): boolean {
    return Boolean(this.credentials.accessKey);
  }
}
