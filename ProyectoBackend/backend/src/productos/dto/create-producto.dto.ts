
import { Transform, Type } from 'class-transformer';
import {
  IsString,
  IsNumber,
  IsNotEmpty,
  Length,
  IsPositive,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateProductoDto {
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'El nombre debe ser una cadena' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @Length(2, 100, {
    message: 'El nombre debe tener entre 2 y 100 caracteres',
  })
  nombre: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString({ message: 'La descripción debe ser una cadena' })
  @MaxLength(500, {
    message: 'La descripción no puede superar los 500 caracteres',
  })
  descripcion?: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio debe ser un número válido con máximo 2 decimales' },
  )
  @IsPositive({ message: 'El precio debe ser mayor a cero' })
  precio: number;

  @IsOptional()
  @IsString({ message: 'La imagen debe ser una cadena' })
  imagen?: string;
}
