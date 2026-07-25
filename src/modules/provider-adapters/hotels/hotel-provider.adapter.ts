export interface HotelProviderAdapter {
  search(input: unknown): Promise<unknown[]>;
}
