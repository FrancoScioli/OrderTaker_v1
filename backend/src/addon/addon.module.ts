import { Module } from '@nestjs/common';
import { AddonService } from './addon.service';
import { AddonController } from './addon.controller';

@Module({
  providers: [AddonService],
  controllers: [AddonController]
})
export class AddonModule {}
