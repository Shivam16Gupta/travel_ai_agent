export interface RetrievalService {
  retrieve(query: string): Promise<unknown[]>;
}
