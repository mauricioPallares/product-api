import { InputType, Field, Float } from '@nestjs/graphql';

@InputType()
export class CreateProductoInput {
  @Field()
  nombre: string;

  @Field()
  descripcion: string;

  @Field(() => Float)
  precio: number;
}
