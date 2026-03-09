import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { UpdateProductDto } from './dto/update-product-dto';
import { CreateProductDto } from './dto/create-product-dto';


@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        name: dto.name,
        description: dto.description,
        basePrice: dto.basePrice,
        type: dto.type,
        sizes: dto.sizes
          ? {
              create: dto.sizes.map((size) => ({
                type: size.type,
                price: size.price,
              })),
            }
          : undefined,
      },
      include: {
        sizes: true,
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany({ include: { sizes: true } });
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { sizes: true },
    });
    if (!product) throw new NotFoundException('Producto no encontrado');
    return product;
  }

  async update(id: number, dto: UpdateProductDto) {
    const { sizes, ...data } = dto;
    await this.ensureExists(id);
    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);
    return this.prisma.product.delete({ where: { id } });
  }

  private async ensureExists(id: number) {
    const exists = await this.prisma.product.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Producto no encontrado');
  }
}
