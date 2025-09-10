import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './courses/entities/course.entity';
import { Student } from './students/entities/student.entity';
import { RedisModule } from '@nestjs-modules/ioredis';
import { StudentsModule } from './students/students.module';
import { CoursesModule } from './courses/courses.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'postgres',  // service name in docker-compose
      port: 5432,
      username: 'postgres',
      password: 'Ashsht7972',
      database: 'courses',
      entities: [Course, Student],
      synchronize: true,
      logging: true,
    }),
    TypeOrmModule.forFeature([Course, Student]),
    RedisModule.forRoot({
      type: 'single',
      url: 'redis://redis:6379'
    }),
    StudentsModule, CoursesModule
  ]
})
export class AppModule { }
