import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosService } from './productos.service.js';
import { ProductosController } from './productos.controller.js';
import { Producto } from './entities/producto.entity.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Producto]), AuthModule], 
  controllers: [ProductosController],
  providers: [ProductosService],
})
export class ProductosModule {}