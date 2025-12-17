import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class Producto {
  @ApiProperty({ example: 1, description: 'Identificador único del producto' })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ example: 'Camiseta', description: 'Nombre del producto' })
  @Column()
  nombre: string;

  @ApiProperty({ example: 'Camiseta de algodón', description: 'Descripción breve del producto' })
  @Column()
  descripcion: string;

  @ApiProperty({ example: 19.99, description: 'Precio del producto' })
  @Column('decimal')
  precio: number;
}
