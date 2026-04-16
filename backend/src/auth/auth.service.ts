import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async register(data: any) {
    if (!data.email || !data.password) throw new BadRequestException('Email and password required');
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const existing = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (existing) throw new BadRequestException('User already exists');
    const user = await this.prisma.user.create({
      data: { email: data.email, password: hashedPassword },
    });
    return { token: this.jwtService.sign({ id: user.id, email: user.email }) };
  }

  async login(data: any) {
    if (!data.email || !data.password) throw new BadRequestException('Email and password required');
    const user = await this.prisma.user.findUnique({ where: { email: data.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const valid = await bcrypt.compare(data.password, user.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    return { token: this.jwtService.sign({ id: user.id, email: user.email }) };
  }
}