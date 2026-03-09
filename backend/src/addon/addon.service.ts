import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateAddonDto } from './dto/create-addon.dto';
import { UpdateAddonDto } from './dto/update-addon.dto';

@Injectable()
export class AddonService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAddonDto) {
    return this.prisma.addon.create({ data: dto });
  }

  async findAll() {
    return this.prisma.addon.findMany();
  }

  async findOne(id: number) {
    const addon = await this.prisma.addon.findUnique({ where: { id } });
    if (!addon) throw new NotFoundException('Adicional no encontrado');
    return addon;
  }

  async update(id: number, dto: UpdateAddonDto) {
    await this.ensureExists(id);
    return this.prisma.addon.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.ensureExists(id);
    return this.prisma.addon.delete({ where: { id } });
  }

  private async ensureExists(id: number) {
    const exists = await this.prisma.addon.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Adicional no encontrado');
  }
}