import { Type } from "class-transformer"
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator"

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(100)
    title: string

    @IsOptional()
    @IsString()
    @MaxLength(366)
    description?: string

    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    userId?: number
}