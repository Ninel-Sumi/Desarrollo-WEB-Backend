
import { Transform, Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsString,
  IsEmail,
  IsOptional,
  Min,
  Max,
  IsInt,
  Matches,
  MaxLength,
} from 'class-validator';

export class CreatePedidoDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @IsString()
  @MaxLength(100, {
    message: 'El nombre no puede superar los 100 caracteres',
  })
  nombre: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsNotEmpty({ message: 'El correo es obligatorio' })
  @IsEmail({}, { message: 'El formato del correo no es válido' })
  email: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsNotEmpty({ message: 'El celular es obligatorio' })
  @IsString()
  @Matches(/^[0-9+\-\s()]{7,20}$/, {
    message: 'El número de celular no tiene un formato válido',
  })
  celular: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsNotEmpty({ message: 'El producto es obligatorio' })
  @IsString()
  @MaxLength(150, {
    message: 'El nombre del producto no puede superar los 150 caracteres',
  })
  producto: string;

  @Type(() => Number)
  @IsInt({ message: 'La cantidad debe ser un número entero' })
  @Min(1, { message: 'La cantidad mínima es 1' })
  @Max(1000, { message: 'La cantidad máxima es 1000' })
  cantidad: number;

  @IsOptional()
  @IsString()
  @MaxLength(150, {
    message: 'El nombre del paquete no puede superar los 150 caracteres',
  })
  paquete?: string;
}
