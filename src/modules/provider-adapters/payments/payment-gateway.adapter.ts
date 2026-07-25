export interface PaymentGatewayAdapter {
  authorize(input: unknown): Promise<unknown>;
}
