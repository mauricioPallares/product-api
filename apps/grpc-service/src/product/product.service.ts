import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from '@app/database/entities/producto.entity';
import { CreateProductDto, UpdateProductDto, Product, Products, ProductById } from './interfaces/product.interface';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Producto)
    private readonly productRepository: Repository<Producto>,
  ) {}

  async create(data: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(data);
    const saved = await this.productRepository.save(product);
    return this.mapToProto(saved);
  }

  async findAll(): Promise<Products> {
    const products = await this.productRepository.find();
    return { products: products.map(p => this.mapToProto(p)) };
  }

  async findOne(data: ProductById): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id: data.id });
    if (!product) {
      throw new NotFoundException(`Product with ID ${data.id} not found`);
    }
    return this.mapToProto(product);
  }

  async update(data: UpdateProductDto): Promise<Product> {
    const product = await this.productRepository.findOneBy({ id: data.id });
    if (!product) {
      throw new NotFoundException(`Product with ID ${data.id} not found`);
    }
    const merged = this.productRepository.merge(product, data);
    const saved = await this.productRepository.save(merged);
    return this.mapToProto(saved);
  }

  async remove(data: ProductById): Promise<ProductById> {
    const result = await this.productRepository.delete(data.id);
    if (result.affected === 0) {
      throw new NotFoundException(`Product with ID ${data.id} not found`);
    }
    return { id: data.id };
  }

  private mapToProto(product: Producto): Product {
    return {
      ...product,
      precio: typeof product.precio === 'string' ? Number.parseFloat(product.precio) : product.precio,
    };
  }
}
