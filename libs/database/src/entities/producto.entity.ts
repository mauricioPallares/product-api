import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ObjectType, Field, Float, ID } from '@nestjs/graphql';

@ObjectType()
@Entity()
export class Producto {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  nombre: string;

  @Field()
  @Column()
  descripcion: string;

  @Field(() => Float)
  @Column('decimal')
  precio: number;
}
