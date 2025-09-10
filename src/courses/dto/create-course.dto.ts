import { IsArray, IsOptional, IsString } from "class-validator";

export class CreateCourseDto {
    @IsString()
    title: string;

    @IsOptional()
    @IsArray()
    studentIds?: number[];
}