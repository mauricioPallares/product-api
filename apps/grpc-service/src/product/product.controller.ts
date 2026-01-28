import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto, ProductById } from './interfaces/product.interface';

@Controller()
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @GrpcMethod('ProductService', 'CreateProduct')
  createProduct(data: CreateProductDto) {
    return this.productService.create(data);
  }

  @GrpcMethod('ProductService', 'FindAll')
  findAll() {
    return this.productService.findAll();
  }

  @GrpcMethod('ProductService', 'FindOne')
  findOne(data: ProductById) {
    return this.productService.findOne(data);
  }

  @GrpcMethod('ProductService', 'UpdateProduct')
  updateProduct(data: UpdateProductDto) {
    return this.productService.update(data);
  }

  @GrpcMethod('ProductService', 'RemoveProduct')
  removeProduct(data: ProductById) {
    return this.productService.remove(data);
  }
}
