import { Module } from '@nestjs/common';
import { Item } from './entities/item.entity';
import { ItemService } from './item.service';
import { ItemController } from './item.controller';

@Module({
  imports: [ItemModule],
  controllers: [ItemController],
  providers: [
    ItemService,
    {
      provide: 'ITEM_REPOSITORY',
      useValue: Item,
    },
  ],
})
export class ItemModule {}
