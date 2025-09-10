import { IsArray, IsOptional, IsString } from "class-validator";

export class CreateStudentDto {
    @IsString()
    fullName: string;

    @IsOptional()
    @IsArray()
    courseIds?: number[];
}
