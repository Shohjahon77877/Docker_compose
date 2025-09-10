import { Student } from "src/students/entities/student.entity";
import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @ManyToMany(() => Student, (student) => student.courses)
    @JoinTable()
    students: Student[];
}