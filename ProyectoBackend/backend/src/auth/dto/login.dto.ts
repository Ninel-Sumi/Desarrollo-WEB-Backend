import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @IsNotEmpty({ message: 'El usuario es obligatorio' })
  @IsString()
  usuario: string;

  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @IsString()
  password: string;

  @IsNotEmpty({ message: 'El token CAPTCHA es obligatorio' })
  @IsString()
  captchaToken: string;

  @IsNotEmpty({ message: 'Debes ingresar el resultado del CAPTCHA' })
  @IsString()
  resultadoCaptcha: string;
}