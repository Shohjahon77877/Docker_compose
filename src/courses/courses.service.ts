import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Course } from '../courses/entities/course.entity';
import { Student } from '../students/entities/student.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course) private coursesRepo: Repository<Course>,
    @InjectRepository(Student) private studentsRepo: Repository<Student>,
  ) { }

  findAll(): Promise<Course[]> {
    return this.coursesRepo.find({ relations: ['students'] });
  }

  findOne(id: number): Promise<Course | null> {
    return this.coursesRepo.findOne({
      where: { id },
      relations: ['students'],
    });
  }

  async create(dto: CreateCourseDto): Promise<Course> {
    const course = this.coursesRepo.create({ title: dto.title });

    if (dto.studentIds?.length) {
      course.students = await this.studentsRepo.find({
        where: { id: In(dto.studentIds) },
      });
    }

    return this.coursesRepo.save(course);
  }

  async update(id: number, dto: UpdateCourseDto): Promise<Course> {
    const course = await this.coursesRepo.findOneBy({ id });
    if (!course) throw new Error('Course not found');

    if (dto.title !== undefined) {
      course.title = dto.title;
    }

    if (dto.studentIds?.length) {
      course.students = await this.studentsRepo.find({
        where: { id: In(dto.studentIds) },
      });
    }

    return this.coursesRepo.save(course);
  }

  async remove(id: number): Promise<void> {
    await this.coursesRepo.delete(id);
  }
}
