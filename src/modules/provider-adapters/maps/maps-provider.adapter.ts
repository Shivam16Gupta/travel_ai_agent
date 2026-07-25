export interface MapsProviderAdapter {
  geocode(input: unknown): Promise<unknown>;
}
