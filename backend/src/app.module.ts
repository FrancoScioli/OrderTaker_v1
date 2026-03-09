import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductModule } from './product/product.module';
import { PrismaModule } from './prisma.module';
import { AddonModule } from './addon/addon.module';
import { OrderModule } from './order/order.module';

@Module({
  imports: [PrismaModule, ProductModule, AddonModule, OrderModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
