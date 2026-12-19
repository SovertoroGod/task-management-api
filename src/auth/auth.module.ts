import { Module } from '@nestjs/common';
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';

@Module({
  imports: [
    JwtModule.register({
      global: true, // Makes JwtService available across your entire app
      secret: process.env.JWT_SECRET || 'your-super-secret-key',
      signOptions: { expiresIn: '1h' }, // Token expiration time
    }), PrismaModule],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
