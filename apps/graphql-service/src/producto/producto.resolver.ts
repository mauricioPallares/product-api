import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ProductoService } from './producto.service';
import { Producto } from '@app/database/entities/producto.entity';
import { CreateProductoInput } from './dto/create-producto.input';
import { UpdateProductoInput } from './dto/update-producto.input';

@Resolver(() => Producto)
export class ProductoResolver {
  constructor(private readonly productoService: ProductoService) {}

  @Mutation(() => Producto)
  createProducto(@Args('createProductoInput') createProductoInput: CreateProductoInput) {
    return this.productoService.create(createProductoInput);
  }

  @Query(() => [Producto], { name: 'productos' })
  findAll() {
    return this.productoService.findAll();
  }

  @Query(() => Producto, { name: 'producto' })
  findOne(@Args('id', { type: () => ID }) id: number) {
    return this.productoService.findOne(id);
  }

  @Mutation(() => Producto)
  updateProducto(@Args('updateProductoInput') updateProductoInput: UpdateProductoInput) {
    return this.productoService.update(updateProductoInput.id, updateProductoInput);
  }

  @Mutation(() => Boolean)
  removeProducto(@Args('id', { type: () => ID }) id: number) {
    return this.productoService.remove(id);
  }
}
