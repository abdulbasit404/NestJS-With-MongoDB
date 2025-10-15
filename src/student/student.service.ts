import { Injectable, Param } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Student, StudentSchemaType } from './student.schema';
import { Model } from 'mongoose';

@Injectable()
export class StudentService {
  constructor(
    @InjectModel(Student.name)
    private studentSchemaType: Model<StudentSchemaType>,
  ) {}

  StudentRoute() {
    return 'Student Route Started';
  }

  async createStudent(data: Partial<Student>): Promise<Student> {
    const newStudent = new this.studentSchemaType(data);
    return newStudent.save();
  }

  async getAllStudent(): Promise<Student[]> {
    return this.studentSchemaType.find().exec();
  }

  async getStudentById(id: string) {
    return this.studentSchemaType.findById(id).exec();
  }

  async updataStundet(
    id: string,
    data: Partial<Student>,
  ): Promise<Student | null> {
    return this.studentSchemaType
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
  }

  async deleteStudent(id: string): Promise<Student | null> {
    return this.studentSchemaType.findByIdAndDelete(id).exec();
  }
}
