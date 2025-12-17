import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductoService {
  private readonly logger = new Logger(ProductoService.name);

  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  create(createProductoDto: CreateProductoDto) {
    this.logger.log(
      `Creando producto en servicio con datos: ${JSON.stringify(
        createProductoDto,
      )}`,
    );
    const producto = this.productoRepository.create(createProductoDto);
    return this.productoRepository.save(producto);
  }

  findAll() {
    this.logger.log('Listando todos los productos desde el servicio');
    return this.productoRepository.find();
  }

  async findOne(id: number) {
    this.logger.log(`Buscando producto con ID ${id} en el servicio`);
    const producto = await this.productoRepository.findOneBy({ id });
    if (!producto) {
      throw new NotFoundException(`El producto con ID #${id} no fue encontrado`);
    }
    return producto;
  }

  async update(id: number, updateProductoDto: UpdateProductoDto) {
    this.logger.log(
      `Actualizando producto con ID ${id} en el servicio, datos: ${JSON.stringify(
        updateProductoDto,
      )}`,
    );
    const producto = await this.findOne(id);
    this.productoRepository.merge(producto, updateProductoDto);
    return this.productoRepository.save(producto);
  }

  async remove(id: number) {
    this.logger.log(`Eliminando producto con ID ${id} en el servicio`);
    const producto = await this.findOne(id);
    return this.productoRepository.remove(producto);
  }
}
