export class ProductById {
  id: number;
}

export class CreateProductDto {
  nombre: string;
  descripcion: string;
  precio: number;
}

export class UpdateProductDto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

export class Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

export class Products {
  products: Product[];
}
