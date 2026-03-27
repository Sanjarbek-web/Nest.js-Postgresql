
import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({tableName:'users'})
export class User extends Model<User>{
    @Column({
        type:DataType.INTEGER,
        autoIncrement: true,
        primaryKey:true,
    })
    declare id:number;

    @Column({
        type: DataType.STRING,
        allowNull:false,
    })
    firstname: string;

    @Column({
        type:DataType.STRING,
        allowNull: false
    })
    lastname: string;

    @Column({
        type: DataType.INTEGER,
    })
    age: number;
}
