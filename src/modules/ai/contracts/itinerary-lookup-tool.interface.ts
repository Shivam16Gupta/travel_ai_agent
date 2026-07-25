export interface ItineraryLookupTool {
  getItinerary(id: string): Promise<unknown>;
}
