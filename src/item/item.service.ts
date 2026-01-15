import {
  Injectable,
  Inject,
  OnModuleInit,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { PurchaseRequestDto } from './dto/create-item.dto';
import * as fs from 'fs';
import * as path from 'path';
import { Item } from './entities/item.entity';



@Injectable()
export class ItemService implements OnModuleInit {
  private readonly logger = new Logger(ItemService.name);
  private readonly budgetPath = path.join(process.cwd(), 'Budget.json');
  private budget: number = 0;

  constructor(
    @Inject('ITEM_REPOSITORY')
    private itemRepository: typeof Item,
  ) {}

  onModuleInit() {
    try {
      if (!fs.existsSync(this.budgetPath)) {
        fs.writeFileSync(this.budgetPath, '100000');
      }
      const data = fs.readFileSync(this.budgetPath, 'utf8');
      this.budget = parseFloat(data);
    } catch (err) {
      this.logger.error('Error loading budget file');
      this.budget = 0;
    }
  }

  private saveBudgetToFile() {
    fs.writeFileSync(this.budgetPath, this.budget.toString());
  }

  async purchase(dto:PurchaseRequestDto ) {
    let totalCost = 0;
    dto.purchases.forEach((p) => (totalCost += p.quantity * p.pricePerUnit));

    if (this.budget - totalCost < 0) {
      throw new BadRequestException('Not enough budget for this purchase');
    }

    const results: any = [];

    for (const p of dto.purchases) {
      let item = await this.itemRepository.findOne({ where: { name: p.name } });

      if (item) {
        item.quantity += p.quantity;
        item.pricePerUnit = p.pricePerUnit;
        await item.save();
      } else {
        item = await this.itemRepository.create({
          name: p.name,
          quantity: p.quantity,
          pricePerUnit: p.pricePerUnit,
        } as any);
      }

      results.push({
        name: item.name,
        newQuantity: item.quantity,
        spent: p.quantity * p.pricePerUnit,
      });
    }

    this.budget -= totalCost;
    this.saveBudgetToFile();

    return { results, currentBudget: this.budget };
  }

  async sell(dto: any) {
    const results: any = [];

    for (const s of dto.sales) {
      const item = await this.itemRepository.findOne({
        where: { name: s.name },
      });

      if (!item || item.quantity < s.quantity) {
        throw new BadRequestException(
          `Invalid sale: ${s.name} not found or insufficient stock`,
        );
      }

      const moneyFromSale = s.quantity * item.pricePerUnit;
      const refund = moneyFromSale * 0.9;

      item.quantity -= s.quantity;
      await item.save();

      this.budget += refund;
      results.push({
        name: item.name,
        newQuantity: item.quantity,
        refundGenerated: refund,
      });
    }

    this.saveBudgetToFile();
    return { results, currentBudget: this.budget };
  }
}
