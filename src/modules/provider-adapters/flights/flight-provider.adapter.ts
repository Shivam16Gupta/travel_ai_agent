export interface FlightProviderAdapter {
  search(input: unknown): Promise<unknown[]>;
}
