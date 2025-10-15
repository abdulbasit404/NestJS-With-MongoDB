import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.schema';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}
  @Post()
  async createStudent(@Body() data: Partial<User>) {
    return this.userService.createStudent(data);
  }

  @Get()
  async getStudent() {
    return this.userService.getStudent();
  }

  @Get(':id')
  async getStudentById(@Param('id') id: string) {
    return this.userService.getStudentById(id);
  }

  @Put(':id')
  async updatePutStudent(@Param('id') id: string, @Body() data: Partial<User>) {
    return this.userService.updatePutStudent(id, data);
  }

  @Patch(':id')
  async updatePatchStudent(
    @Param('id') id: string,
    @Body() data: Partial<User>,
  ) {
    return this.userService.updatePatchStudent(id, data);
  }

  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    return this.userService.deleteUser(id);
  }
}
