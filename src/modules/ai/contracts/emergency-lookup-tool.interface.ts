export interface EmergencyLookupTool {
  getEmergencyContacts(countryCode: string): Promise<unknown>;
}
