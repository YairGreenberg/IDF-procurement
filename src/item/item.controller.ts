
import { Controller, Post, Body, Param, UploadedFile, UseInterceptors } from '@nestjs/common';
import { ItemService } from './item.service';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateSellRequestDto } from './dto/update-item.dto'; 
import { FileInterceptor } from '@nestjs/platform-express';

@Controller() 
export class ItemController {
  constructor(private readonly itemService: ItemService) {}

  @Post('transactions/purchase')
  purchase(@Body() purchaseDto: any) {
    return this.itemService.purchase(purchaseDto);
  }

  @Post('transactions/sell')
  sell(@Body() sellDto: UpdateSellRequestDto) {
    return this.itemService.sell(sellDto);
  }

  @Post('images/check/:itemId')
  @UseInterceptors(FileInterceptor('image')) 
  checkImage(@Param('itemId') itemId: string, @UploadedFile() file: Express.Multer.File) {
    if (!file) {
      return { itemId, isValid: false, reason: 'No file uploaded' };
    }

    const maxSize = 250 * 1024 * 1024; 
    const isPng = file.mimetype === 'image/png'; 
    const isSizeOk = file.size <= maxSize;

    if (!isPng) {
      return { itemId, isValid: false, reason: 'Only PNG allowed' };
    }
    
    if (!isSizeOk) {
      return { itemId, isValid: false, reason: 'File is too large' }; 
    }

    return { itemId, isValid: true, reason: null };
  }
}


