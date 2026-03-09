import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export enum ProductType {
  BURGER = 'BURGER',
  OTHER = 'OTHER',
}

export enum SizeType {
  SIMPLE = 'SIMPLE',
  DOBLE = 'DOBLE',
  TRIPLE = 'TRIPLE',
}

class ProductSizeDTO {
  @IsEnum(SizeType)
  type: SizeType;

  @IsInt()
  price: number;
}

export class CreateProductDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsInt()
  basePrice: number;

  @IsEnum(ProductType)
  type: ProductType;

  @ValidateNested({ each: true })
  @Type(() => ProductSizeDTO)
  sizes: ProductSizeDTO[];
}
