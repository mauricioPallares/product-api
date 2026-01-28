import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '@app/database/entities/producto.entity';
import { CreateProductoInput } from './dto/create-producto.input';
import { UpdateProductoInput } from './dto/update-producto.input';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  create(createProductoInput: CreateProductoInput): Promise<Producto> {
    const newProducto = this.productoRepository.create(createProductoInput);
    return this.productoRepository.save(newProducto);
  }

  findAll(): Promise<Producto[]> {
    return this.productoRepository.find();
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productoRepository.findOneBy({ id });
    if (!producto) {
      throw new NotFoundException(`Producto with ID ${id} not found`);
    }
    return producto;
  }

  async update(id: number, updateProductoInput: UpdateProductoInput): Promise<Producto> {
    const producto = await this.findOne(id);
    const updatedProducto = this.productoRepository.merge(producto, updateProductoInput);
    return this.productoRepository.save(updatedProducto);
  }

  async remove(id: number): Promise<boolean> {
    const result = await this.productoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Producto with ID ${id} not found`);
    }
    return true;
  }
}
