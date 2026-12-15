
import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';
import { randomBytes, createHash } from 'node:crypto';

import { Usuario } from './entities/usuario.entity.js';
import { LogAcceso } from './entities/log-acceso.entity.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import { SolicitarRecuperacionDto } from './dto/solicitar-recuperacion.dto.js';
import { RestablecerPasswordDto } from './dto/restablecer-password.dto.js';
import { EmailService } from './email/email.service.js';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,

    @InjectRepository(LogAcceso)
    private readonly logAccesoRepo: Repository<LogAcceso>,

    private readonly jwtService: JwtService,

    private readonly emailService: EmailService,

    private readonly configService: ConfigService,
  ) {}

  generarCaptcha() {
    const num1 = Math.floor(Math.random() * 9) + 1;
    const num2 = Math.floor(Math.random() * 9) + 1;

    const captchaToken = this.jwtService.sign(
      {
        tipo: 'captcha',
        respuesta: num1 + num2,
      },
      { expiresIn: '5m' },
    );

    return {
      num1,
      num2,
      captchaToken,
    };
  }

  async login(loginDto: LoginDto, ip: string, userAgent: string) {
    try {
      const captchaVerificado = await this.jwtService.verifyAsync(
        loginDto.captchaToken,
      );

      if (
        captchaVerificado.tipo !== 'captcha' ||
        Number(loginDto.resultadoCaptcha) !== captchaVerificado.respuesta
      ) {
        throw new Error();
      }
    } catch {
      throw new BadRequestException({
        mensaje: 'CAPTCHA incorrecto o expirado',
      });
    }

    const user = await this.usuarioRepo.findOne({
      where: { usuario: loginDto.usuario },
    });

    if (!user) {
      throw new BadRequestException({
        mensaje: 'Usuario o contraseña incorrectos',
      });
    }

    if (user.estado === 0) {
      throw new BadRequestException({
        mensaje: 'Esta cuenta está desactivada',
      });
    }

    const ahora = new Date();

    if (user.bloqueado_hasta && user.bloqueado_hasta > ahora) {
      const segundosRestantes = Math.ceil(
        (user.bloqueado_hasta.getTime() - ahora.getTime()) / 1000,
      );

      const minutosRestantes = Math.ceil(segundosRestantes / 60);

      throw new BadRequestException({
        mensaje: `Cuenta bloqueada. Intenta nuevamente en ${minutosRestantes} minuto(s).`,
      });
    }

    if (user.bloqueado_hasta && user.bloqueado_hasta <= ahora) {
      user.intentos_fallidos = 0;
      user.bloqueado_hasta = null;
      await this.usuarioRepo.save(user);
    }

    const passwordValido = await bcrypt.compare(
      loginDto.password,
      user.password_hash,
    );

    if (!passwordValido) {
      user.intentos_fallidos += 1;

      if (user.intentos_fallidos >= 3) {
        user.intentos_fallidos = 3;
        user.bloqueado_hasta = new Date(Date.now() + 5 * 60 * 1000);

        await this.usuarioRepo.save(user);

        throw new BadRequestException({
          mensaje: 'Has superado los 3 intentos. Tu cuenta ha sido bloqueada durante 5 minutos.',
        });
      }

      await this.usuarioRepo.save(user);

      const intentosRestantes = 3 - user.intentos_fallidos;

      throw new BadRequestException({
        mensaje: `Usuario o contraseña incorrectos. Te quedan ${intentosRestantes} intento(s).`,
      });
    }

    user.intentos_fallidos = 0;
    user.bloqueado_hasta = null;
    await this.usuarioRepo.save(user);

    try {
      await this.logAccesoRepo.save({
        id_usuario: user.id,
        usuario: user.usuario,
        ip: ip || '127.0.0.1',
        evento: 'ingreso',
        browser: userAgent ? userAgent.substring(0, 250) : 'Navegador Web',
      });
    } catch (error) {
      console.error('Error al registrar log de acceso:', error);
    }

    const token = this.jwtService.sign({
      sub: user.id,
      usuario: user.usuario,
      rol: user.rol,
    });

    return {
      mensaje: `¡Bienvenid@, ${user.usuario}!`,
      token,
      id: user.id,
      usuario: user.usuario,
      rol: user.rol,
    };
  }

  async register(registerDto: RegisterDto) {
    const usuarioExistente = await this.usuarioRepo.findOne({
      where: { usuario: registerDto.usuario },
    });

    if (usuarioExistente) {
      throw new BadRequestException({
        mensaje: 'El nombre de usuario ya está registrado',
      });
    }

    const passwordHash = await bcrypt.hash(registerDto.password, 10);

    const nuevoUsuario = this.usuarioRepo.create({
      usuario: registerDto.usuario,
      correo: registerDto.correo,
      password_hash: passwordHash,
      rol: 'usuario',
      estado: 1,
      intentos_fallidos: 0,
      bloqueado_hasta: null,
    });

    await this.usuarioRepo.save(nuevoUsuario);

    return {
      mensaje: 'Usuario registrado exitosamente. Ya puedes iniciar sesión.',
    };
  }

  async solicitarRecuperacion(dto: SolicitarRecuperacionDto) {
    const correo = dto.correo.trim().toLowerCase();

    const usuario = await this.usuarioRepo
      .createQueryBuilder('usuario')
      .where('LOWER(usuario.correo) = :correo', { correo })
      .getOne();

    const mensaje =
      'Si el correo está asociado a una cuenta, recibirás instrucciones para restablecer tu contraseña.';

    if (!usuario) {
      return { mensaje };
    }

    const token = randomBytes(32).toString('hex');

    const tokenHash = createHash('sha256')
      .update(token)
      .digest('hex');

    usuario.token_recuperacion = tokenHash;
    usuario.token_recuperacion_expira = new Date(
      Date.now() + 15 * 60 * 1000,
    );

    await this.usuarioRepo.save(usuario);

    const frontendUrl = this.configService
      .get<string>('FRONTEND_URL')
      ?.replace(/\/+$/, '');

    if (!frontendUrl) {
      usuario.token_recuperacion = null;
      usuario.token_recuperacion_expira = null;
      await this.usuarioRepo.save(usuario);
      throw new Error('No está configurada la dirección del frontend.');
    }

    const enlace = `${frontendUrl}?token=${token}`;

    try {
      await this.emailService.enviarCorreoRecuperacion(
        usuario.correo,
        enlace,
      );
    } catch (error) {
      usuario.token_recuperacion = null;
      usuario.token_recuperacion_expira = null;
      await this.usuarioRepo.save(usuario);

      console.error('Error al enviar correo de recuperación:', error);
    }

    return { mensaje };
  }

  async restablecerPassword(dto: RestablecerPasswordDto) {
    if (dto.password !== dto.confirmarPassword) {
      throw new BadRequestException({
        mensaje: 'Las contraseñas no coinciden.',
      });
    }

    const tokenHash = createHash('sha256')
      .update(dto.token)
      .digest('hex');

    const usuario = await this.usuarioRepo.findOne({
      where: { token_recuperacion: tokenHash },
    });

    if (!usuario) {
      throw new BadRequestException({
        mensaje: 'El enlace de recuperación no es válido o ya fue utilizado.',
      });
    }

    if (
      !usuario.token_recuperacion_expira ||
      usuario.token_recuperacion_expira <= new Date()
    ) {
      usuario.token_recuperacion = null;
      usuario.token_recuperacion_expira = null;
      await this.usuarioRepo.save(usuario);

      throw new BadRequestException({
        mensaje: 'El enlace de recuperación ha expirado. Solicita uno nuevo.',
      });
    }

    usuario.password_hash = await bcrypt.hash(dto.password, 10);

    usuario.token_recuperacion = null;
    usuario.token_recuperacion_expira = null;
    usuario.intentos_fallidos = 0;
    usuario.bloqueado_hasta = null;

    await this.usuarioRepo.save(usuario);

    return {
      mensaje: 'Tu contraseña fue restablecida correctamente. Ya puedes iniciar sesión.',
    };
  }

  async logout(user: any, ip: string, userAgent: string) {
    try {
      await this.logAccesoRepo.save({
        id_usuario: user.sub,
        usuario: user.usuario,
        ip: ip || '127.0.0.1',
        evento: 'salida',
        browser: userAgent ? userAgent.substring(0, 250) : 'Navegador Web',
      });
    } catch (error) {
      console.error('Error al registrar salida:', error);
    }

    return {
      mensaje: 'Sesión cerrada correctamente',
    };
  }
}
