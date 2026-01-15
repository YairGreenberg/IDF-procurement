import { Product } from "../enum/item.enum";
import { Model ,Column,DataType, Table} from "sequelize-typescript";
@Table
export class Item extends Model{

    @Column({
        type: DataType.STRING,
        unique: true,
        allowNull: false,
    })
    name!: string;

    @Column({
    type: DataType.ENUM(...Object.values(Product)),
    allowNull: false,
    })
    type: Product;

    @Column
    quantity!: number;

    @Column
    pricePerUnit!: number;

    @Column({
    allowNull: false,
        
    })
    hasImage: boolean;



}
