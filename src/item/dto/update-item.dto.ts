export class UpdateSellItemDto {
  id: string;
  quantity: number;
}

export class UpdateSellRequestDto {
  sales: UpdateSellItemDto[];
}
