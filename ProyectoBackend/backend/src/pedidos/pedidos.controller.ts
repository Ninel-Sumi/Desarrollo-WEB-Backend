
import {
  Controller,
  Get,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  Res,
  UseGuards,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PedidosService } from './pedidos.service.js';
import { CreatePedidoDto } from './dto/create-pedido.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@ApiTags('pedidos')
@Controller()
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  @Post('pedidos')
  @UseInterceptors(
    FileInterceptor('comprobante', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          cb(null, `${Date.now()}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  create(
    @Body() createPedidoDto: CreatePedidoDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const comprobante = file ? file.filename : null;
    return this.pedidosService.create(createPedidoDto, comprobante);
  }

  @Get('pedidos')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'administrador')
  @ApiBearerAuth()
  findAll() {
    return this.pedidosService.findAll();
  }

  @Get('reporte-pedidos')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'administrador')
  @ApiBearerAuth()
  getReport(@Res() res: any) {
    return this.pedidosService.generatePdfReport(res);
  }

  @Post('factura-reserva-pdf')
  getFacturaReservaPdf(@Body() body: any, @Res() res: any) {
    return this.pedidosService.generateReservationInvoicePdf(body, res);
  }

  @Get('estadisticas-productos')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'administrador')
  @ApiBearerAuth()
  getStatistics() {
    return this.pedidosService.getStatistics();
  }
}
