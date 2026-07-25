import { AuthService } from '../auth.service';

describe('AuthService', () => {
  it('should return stub tokens on login', async () => {
    const service = new AuthService();
    const result = await service.login({ email: 'user@example.com', password: 'password123' });
    expect(result.accessToken).toBeDefined();
    expect(result.refreshToken).toBeDefined();
  });
});
