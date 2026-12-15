
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductosModule } from './productos/productos.module.js';
import { PaquetesModule } from './paquetes/paquetes.module.js';
import { ReferenciasModule } from './referencias/referencias.module.js';
import { PedidosModule } from './pedidos/pedidos.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 3306,
      database: process.env.DB_NAME || 'dulces_tentaciones',
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD ?? '',
      autoLoadEntities: true,
      synchronize: process.env.DB_SYNCHRONIZE === 'true',
      ssl:
        process.env.DB_SSL === 'true'
          ? { rejectUnauthorized: false }
          : undefined,
    }),
    ProductosModule,
    PaquetesModule,
    ReferenciasModule,
    PedidosModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
