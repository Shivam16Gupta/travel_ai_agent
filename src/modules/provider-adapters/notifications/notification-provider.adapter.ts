export interface NotificationProviderAdapter {
  send(input: unknown): Promise<void>;
}
