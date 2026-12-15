
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';
import { Usuario } from './entities/usuario.entity.js';
import { LogAcceso } from './entities/log-acceso.entity.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { RolesGuard } from './guards/roles.guard.js';
import { EmailService } from './email/email.service.js';

@Module({
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([Usuario, LogAcceso]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dulces_tentaciones_secret_key_2026',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, RolesGuard, EmailService],
  exports: [AuthService, JwtModule, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}
