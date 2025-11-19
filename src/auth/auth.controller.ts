import { Controller, Post, Body, UseGuards, Req, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { LoginDto } from './dto/login.dto';
import { UsersService } from 'src/users/user.service';
import { AuthTokenInterceptor } from './interceptors/auth-token.interceptor';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService, private userService: UsersService) { }

  @Post('login')
  @UseGuards(LocalAuthGuard)
  @UseInterceptors(AuthTokenInterceptor)
  async login(@Body() dto: LoginDto) {
    return await this.authService.login(dto);
  }

  @Post('refresh')
  async refresh(@Body('refresh_token') refresh_token: string) {
    return this.authService.rotateRefreshToken(refresh_token);
  }

  @Post('logout')
  async logout(@Body('refresh_token') refresh_token: string) {
    await this.authService.revokeRefreshToken(refresh_token);
    return { ok: true };
  }
}