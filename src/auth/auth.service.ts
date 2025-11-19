import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RefreshToken } from './entities/refresh-token.entity';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from 'src/users/user.service';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    @InjectRepository(RefreshToken)
    private refreshRepo: Repository<RefreshToken>,
    private config: ConfigService,
  ) { }

  async validateUser(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const ok = await bcrypt.compare(pass, user.password);
    if (ok) {
      // strip sensitive fields
      // return minimal payload
      const { password, ...rest } = user as any;
      return rest;
    }
    return null;
  }

  async login(user: Partial<User>) {
    user = await this.validateUser(user.email, user.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.role
    };
    const accessToken = this.jwtService.sign(payload)

    const refreshToken = await this.createRefreshToken(user.id);
    return {
      access_token: accessToken,
      refresh_token: refreshToken.refreshToken,
      refresh_expires_at: refreshToken.expiresAt
    };
  }




  async createRefreshToken(userId: number) {
    const raw = this.generateToken();
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(raw, salt);

    const expiresIn = parseInt(this.config.get('REFRESH_TTL_SECONDS') || '604800', 10); // default 7 days
    const token = this.refreshRepo.create({
      tokenHash: hash,
      user: { id: userId } as any,
      expiresAt: new Date(Date.now() + expiresIn * 1000),
    });
    await this.refreshRepo.save(token);
    return { refreshToken: raw, expiresAt: token.expiresAt };
  }

  private generateToken(length = 64) {
    return require('crypto').randomBytes(length).toString('hex');
  }

  async rotateRefreshToken(oldToken: string) {
    const tokens = await this.refreshRepo.find({ where: { revoked: false }, relations: ['user'] });
    // find matching hash
    for (const t of tokens) {
      const ok = await bcrypt.compare(oldToken, t.tokenHash);
      if (!ok) continue;
      // check expiry
      if (t.expiresAt.getTime() < Date.now() || t.revoked) throw new UnauthorizedException('Refresh token invalid');
      // revoke old
      t.revoked = true;
      await this.refreshRepo.save(t);
      // issue new
      const { refreshToken } = await this.createRefreshToken(t.user.id);
      const payload = { sub: t.user.id, email: t.user.email, roles: t.user.role };
      const access = this.jwtService.sign(payload);
      return { access_token: access, refresh_token: refreshToken };
    }
    throw new UnauthorizedException('Refresh token not found');
  }

  async revokeRefreshToken(tokenStr: string) {
    const tokens = await this.refreshRepo.find({ where: {}, relations: ['user'] });
    for (const t of tokens) {
      const ok = await bcrypt.compare(tokenStr, t.tokenHash);
      if (!ok) continue;
      t.revoked = true;
      await this.refreshRepo.save(t);
      return true;
    }
    return false;
  }

  async revokeAllForUser(userId: string) {
    await this.refreshRepo.createQueryBuilder()
      .update(RefreshToken)
      .set({ revoked: true })
      .where('userId = :userId', { userId })
      .execute();
  }

}