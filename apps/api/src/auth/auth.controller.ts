import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}
  @Post('register') register(@Body() b: { email: string; password: string; name?: string }) {
    return this.auth.register(b.email, b.password, b.name);
  }
  @Post('login') login(@Body() b: { email: string; password: string }) {
    return this.auth.login(b.email, b.password);
  }
}