import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PedidosService } from './pedidos.service.js';
import { PedidosController } from './pedidos.controller.js';
import { Pedido } from './entities/pedido.entity.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Pedido]), AuthModule],
  controllers: [PedidosController],
  providers: [PedidosService],
})
export class PedidosModule {} 