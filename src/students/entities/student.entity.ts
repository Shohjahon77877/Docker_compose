import { Course } from "src/courses/entities/course.entity";
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Student {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    fullName: string;

    @ManyToMany(() => Course, (course) => course.students, { eager: true })
    courses: Course[];
}
