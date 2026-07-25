import { Injectable } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  async register(input: RegisterDto) {
    return { userId: 'stub-user-id', email: input.email };
  }

  async login(input: LoginDto) {
    return {
      accessToken: 'stub-access-token',
      refreshToken: 'stub-refresh-token',
      user: { id: 'stub-user-id', email: input.email },
    };
  }

  async me() {
    return { id: 'stub-user-id', email: 'user@example.com' };
  }
}
