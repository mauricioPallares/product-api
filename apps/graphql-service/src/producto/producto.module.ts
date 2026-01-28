import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoService } from './producto.service';
import { ProductoResolver } from './producto.resolver';
import { Producto } from '@app/database/entities/producto.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Producto])],
  providers: [ProductoResolver, ProductoService],
})
export class ProductoModule {}
