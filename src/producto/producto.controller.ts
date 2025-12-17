import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, Logger } from '@nestjs/common';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Producto } from './entities/producto.entity';


@ApiTags('productos')
@Controller('producto')
export class ProductoController {
  private readonly logger = new Logger(ProductoController.name);

  constructor(private readonly productoService: ProductoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo producto' })
  @ApiResponse({ status: 201, description: 'Producto creado exitosamente.', type: Producto })
  @ApiResponse({ status: 400, description: 'Datos inválidos.' })
  create(@Body() createProductoDto: CreateProductoDto) {
    this.logger.log(`Creando producto con datos: ${JSON.stringify(createProductoDto)}`);
    return this.productoService.create(createProductoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los productos' })
  @ApiResponse({ status: 200, description: 'Lista de todos los productos.', type: [Producto] })
  findAll() {
    this.logger.log('Obteniendo todos los productos');
    return this.productoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un producto por ID' })
  @ApiResponse({ status: 200, description: 'Producto encontrado.', type: Producto })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Buscando producto con id: ${id}`);
    return this.productoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un producto por ID' })
  @ApiResponse({ status: 200, description: 'Producto actualizado exitosamente.', type: Producto })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateProductoDto: UpdateProductoDto) {
    this.logger.log(`Actualizando producto con id: ${id}, datos: ${JSON.stringify(updateProductoDto)}`);
    return this.productoService.update(id, updateProductoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un producto por ID' })
  @ApiResponse({ status: 200, description: 'Producto eliminado exitosamente.', type: Producto })
  @ApiResponse({ status: 404, description: 'Producto no encontrado.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`Eliminando producto con id: ${id}`);
    return this.productoService.remove(id);
  }
}
