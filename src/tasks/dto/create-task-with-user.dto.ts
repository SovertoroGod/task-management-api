import { IsInt, IsNotEmpty, Min } from "class-validator"
import { CreateTaskDto } from "./create-task.dto.js"
import { Type } from "class-transformer"

export class CreateTaskWithUser extends CreateTaskDto{
    @IsNotEmpty()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    userId: number
}