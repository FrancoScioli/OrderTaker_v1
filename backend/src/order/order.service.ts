import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateOrderDto) {
    // validar cliente por email
    const client = await this.prisma.client.upsert({
      where: { email: dto.email },
      update: {
        name: dto.name,
        surname: dto.surname,
        phone: dto.phone,
      },
      create: {
        name: dto.name,
        surname: dto.surname,
        email: dto.email,
        phone: dto.phone,
      },
    });

    // Validaciones antes de crear pedido
    for (const item of dto.items) {
      const product = await this.prisma.product.findUnique({ where: { id: item.productId } });
      if (!product) throw new NotFoundException(`Producto con ID ${item.productId} no existe`);

      const size = await this.prisma.productSize.findUnique({ where: { id: item.sizeId } });
      if (!size) throw new NotFoundException(`Tamaño con ID ${item.sizeId} no existe`);

      for (const addonId of item.addonIds) {
        const addon = await this.prisma.addon.findUnique({ where: { id: addonId } });
        if (!addon) throw new NotFoundException(`Adicional con ID ${addonId} no existe`);
      }
    }

    // Crear pedido
    return this.prisma.order.create({
      data: {
        clientId: client.id,
        items: {
          create: dto.items.map((item) => ({
            product: { connect: { id: item.productId } },
            size: { connect: { id: item.sizeId } },
            addons: {
              create: item.addonIds.map((addonId) => ({
                addon: { connect: { id: addonId } },
              })),
            },
          })),
        },
      },
      include: {
        client: true,
        items: {
          include: {
            product: true,
            size: true,
            addons: { include: { addon: true } },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.order.findMany({
      include: {
        client: true,
        items: {
          include: {
            product: true,
            size: true,
            addons: { include: { addon: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markAsDelivered(id: number) {
    const exists = await this.prisma.order.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Pedido no encontrado');

    return this.prisma.order.update({
      where: { id },
      data: { delivered: true },
    });
  }

}
