export interface TravelSearchTool {
  searchFlights(input: unknown): Promise<unknown>;
  searchHotels(input: unknown): Promise<unknown>;
}
