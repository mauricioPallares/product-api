import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Producto } from '@app/database/entities/producto.entity';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';

@Module({
  imports: [TypeOrmModule.forFeature([Producto])],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule {}
