import { title } from "process";
import { CreateUserDto } from "./create-user.dto.js";
import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { Transform } from "class-transformer";

export class CreateUserWithTaskDto extends CreateUserDto {
        @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
        @IsString()
        @IsNotEmpty()
        @MinLength(3)
        @MaxLength(100)
        title: string
    
        @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
        @IsOptional()
        @IsString()
        @MaxLength(366)
        description?: string
}