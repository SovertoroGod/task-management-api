import { title } from "process";
import { CreateUserDto } from "./create-user.dto.js";
import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserWithTaskDto extends CreateUserDto {
        @IsString()
        @IsNotEmpty()
        @MinLength(3)
        @MaxLength(100)
        title: string
    
        @IsOptional()
        @IsString()
        @MaxLength(366)
        description?: string
}