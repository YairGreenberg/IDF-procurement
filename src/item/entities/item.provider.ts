import { Item } from "./item.entity"
export const userProviders = [
    {
        provide: 'ITEM_REPOSITORY',
        useValue: Item
    }
]