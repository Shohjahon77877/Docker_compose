import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Student } from './entities/student.entity';
import { In, Repository } from 'typeorm';
import { Course } from 'src/courses/entities/course.entity';
import { InjectRedis } from '@nestjs-modules/ioredis';
import Redis from 'ioredis';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student) private studentRepo: Repository<Student>,
    @InjectRepository(Course) private courseRepo: Repository<Course>,
    @InjectRedis() private readonly redis: Redis
  ) { }

  async create(createStudentDto: CreateStudentDto) {
    const student = this.studentRepo.create(createStudentDto);
    const saved = await this.studentRepo.save(student);

    await this.redis.del('students');
    return saved;
  }

  async findAll(): Promise<Student[]> {
    const redisStudents = await this.redis.get('students');
    if (redisStudents != null) {
      console.log(redisStudents);
      return JSON.parse(redisStudents)
    }

    const students = await this.studentRepo.find({ relations: ['courses'] });
    await this.redis.set('students', JSON.stringify(students));

    return students;
  }

  async findOne(id: number) {
    const redisStudent = await this.redis.get(`student:${id}`);
    console.log(redisStudent);
    if (redisStudent != null) {
      console.log(redisStudent);
      return JSON.parse(redisStudent);
    }

    const student = await this.studentRepo.findOneBy({ id });
    if (!student) {
      throw new NotFoundException(`Student not found by id: ${id}`);
    }
    await this.redis.set(`student:${id}`, JSON.stringify(student));
    return student;
  }

  async update(id: number, upData: UpdateStudentDto) {
    const student = await this.studentRepo.findOneBy({ id });
    if (!student) {
      throw new NotFoundException(`Student not found by id: ${id}`);
    }

    student.fullName = upData.fullName != undefined ? upData.fullName : 'Not given';

    if (upData.courseIds?.length) {
      student.courses = await this.courseRepo.find({
        where: { id: In(upData.courseIds) },
      });
    }

    await this.redis.del('students');
    await this.redis.del(`student:${id}`);
    return this.studentRepo.save(student);
  }

  async remove(id: number) {
    await this.redis.del('students');
    await this.redis.del(`student:${id}`);
    return await this.studentRepo.delete(id);
  }
}
