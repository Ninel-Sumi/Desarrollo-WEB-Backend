import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RestablecerPasswordDto {
  @IsNotEmpty({ message: 'El token es obligatorio' })
  @IsString()
  token: string;

  @IsNotEmpty({ message: 'La nueva contraseña es obligatoria' })
  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  password: string;

  @IsNotEmpty({ message: 'Debes confirmar la contraseña' })
  @IsString()
  confirmarPassword: string;
}
