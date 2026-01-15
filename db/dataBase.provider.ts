import { Sequelize } from 'sequelize-typescript';
import { Item } from 'src/item/entities/item.entity';



export const databaseProviders = [
  {
    provide: 'SEQUELIZE',
    useFactory: async () => {
      const sequelize = new Sequelize({
        dialect: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: "951753",
        database: 'item',
      });
      sequelize.addModels([Item]);
      await sequelize.sync();
      return sequelize;
    },
  },
];
