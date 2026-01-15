import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateItemDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsNumber()
  @IsNotEmpty()
  pricePerUnit: number;

   @IsNumber()
  @IsNotEmpty()
  quantity: number;
}
export class PurchaseRequestDto {
  purchases: CreateItemDto[]; 
}

