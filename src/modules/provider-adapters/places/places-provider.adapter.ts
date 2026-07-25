export interface PlacesProviderAdapter {
  nearby(input: unknown): Promise<unknown[]>;
}
