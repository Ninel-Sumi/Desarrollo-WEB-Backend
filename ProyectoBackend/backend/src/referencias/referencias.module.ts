import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReferenciasService } from './referencias.service.js';
import { ReferenciasController } from './referencias.controller.js';
import { Referencia } from './entities/referencia.entity.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Referencia]), AuthModule],
  controllers: [ReferenciasController],
  providers: [ReferenciasService],
})
export class ReferenciasModule {}