import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { ChangePasswordDto } from '../users/dtos/change-password.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Req() req) {
    const user = req.user;
    const access = await this.authService.login(user);
    const refresh = await this.authService.createRefreshToken(user.id);
    return { ...access, refresh_token: refresh.refreshToken, refresh_expires_at: refresh.expiresAt };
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