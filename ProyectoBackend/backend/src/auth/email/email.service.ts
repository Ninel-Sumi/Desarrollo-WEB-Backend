
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter;

  constructor(private readonly configService: ConfigService) {
    const email = this.configService.get<string>('GMAIL_USER');
    const password = this.configService.get<string>('GMAIL_APP_PASSWORD');

    if (!email || !password) {
      console.warn(
        '⚠️ Faltan las credenciales de Gmail (GMAIL_USER / GMAIL_APP_PASSWORD). El envío de correos quedará deshabilitado.',
      );
      this.transporter = null;
      return;
    }

    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: email,
        pass: password,
      },
    });
  }

  async enviarCorreoRecuperacion(
    destinatario: string,
    enlace: string,
  ): Promise<void> {
    if (!this.transporter) {
      throw new InternalServerErrorException(
        'El servicio de correo no está configurado en este entorno.',
      );
    }
    try {
      await this.transporter.sendMail({
        from: `"Dulces Tentaciones" <${this.configService.get<string>('GMAIL_USER')}>`,
        to: destinatario,
        subject: 'Recuperación de contraseña - Dulces Tentaciones',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 25px;">
            <h2 style="color: #b76e79;">Dulces Tentaciones</h2>
            <p>Hemos recibido una solicitud para restablecer la contraseña de tu cuenta.</p>
            <p>Haz clic en el siguiente botón para establecer una nueva contraseña:</p>
            <a href="${enlace}" style="display: inline-block; padding: 12px 24px; background-color: #b76e79; color: white; text-decoration: none; border-radius: 6px;">
              Restablecer contraseña
            </a>
            <p>Este enlace estará disponible durante 15 minutos.</p>
            <p>Si no solicitaste este cambio, puedes ignorar este mensaje.</p>
            <hr>
            <small>Este es un mensaje automático de Dulces Tentaciones.</small>
          </div>
        `,
      });
    } catch {
      throw new InternalServerErrorException(
        'No se pudo enviar el correo de recuperación.',
      );
    }
  }
}
