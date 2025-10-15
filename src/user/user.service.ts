import { Injectable } from '@nestjs/common';
import { User, UserSchemaType } from './user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userSchemaType: Model<UserSchemaType>,
  ) {}

  async createStudent(data: Partial<User>): Promise<User> {
    const newUserAdd = new this.userSchemaType(data);
    return newUserAdd.save();
  }
  async getStudent(): Promise<User[]> {
    return this.userSchemaType.find().exec();
  }

  async getStudentById(id: string): Promise<User | null> {
    return this.userSchemaType.findById(id).exec();
  }

  async updatePutStudent(id: string, data: Partial<User>) {
    const updatedStudent = await this.userSchemaType.findByIdAndUpdate(
      id,
      {
        name: data.name ?? null,
        email: data.email ?? null,
        password: data.password ?? null,
      },
      {
        overwrite: true,
        new: true,
      },
    );
    return updatedStudent;
  }

  // Hum patch api ko put api ki trha use kr
  // skte h dono ka taqreeban aik he kaam hai

  async updatePatchStudent(
    id: string,
    data: Partial<User>,
  ): Promise<User | null> {
    return this.userSchemaType
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
  }

  async deleteUser(id: string): Promise<User | null> {
    return this.userSchemaType.findByIdAndDelete(id);
  }
}
