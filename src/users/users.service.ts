import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './user.model';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User,) {}

  async createUser(newUser: any) {
    const insertUser = await this.userModel.create(newUser);
    return { message: "User successfully created", status: 201};
  }

  async getAllUsers() {
    return await this.userModel.findAll();
  }

  async getOneUser(id: number) {
    const findUser = await this.userModel.findByPk(id);
    if (!findUser) throw new NotFoundException("User not found!");
    return findUser;
  }

  async updateUser(id: number, newUser: any) {
    const user = await this.getOneUser(id);
    await user.update(newUser);
    return {message:"User successfully updated!",status:200}
  }

  async deleteUser(id: number) {
    const user = await this.getOneUser(id);
    await user.destroy();
    return { message:"User successfully deleted!",status:200};
  }
}