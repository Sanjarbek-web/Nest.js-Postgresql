import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users') 
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('create')
  createUser(@Body() newUser: any) {
    return this.usersService.createUser(newUser);
  }

  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }

  @Get(':id')
  getOneUser(@Param('id') id: number) {
    return this.usersService.getOneUser(id);
  }

  @Put(':id')
  updateUser(@Param('id') id: number, @Body() newUser: any) {
    return this.usersService.updateUser(id, newUser);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: number) {
    return this.usersService.deleteUser(id);
  }
}