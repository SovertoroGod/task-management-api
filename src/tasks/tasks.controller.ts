import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { title } from 'process';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { GetAllTaskDto } from './dto/getAll-task.dto.js';
import { CreateTaskWithUser } from './dto/create-task-with-user.dto.js';

@Controller('tasks')
export class TasksController {
    constructor(private readonly taskService: TasksService) { }
    
    @Get()
    getAllTasks(@Query() dto: GetAllTaskDto) {
        return this.taskService.findAll(dto);
    }

    @Get(':id')
    getTaskById(@Param("id", ParseIntPipe) id: number) {
        return this.taskService.findById(id);
    }

    @Post()
    createTask(@Body() createTaskDto: CreateTaskDto) {
        return this.taskService.create(createTaskDto);
    }

    @Post('/create-with-user')
    createTaskWithUser(@Body() dto: CreateTaskWithUser) {
        return this.taskService.createWithUser(dto)
    }

    @Post('/create-many-for-user/:userId')
    createMultiTaskForUser(@Param("userId", ParseIntPipe) userId: number, @Body() dto: CreateTaskDto[]) {
        return this.taskService.createMultipleForUser(userId, dto);
    }

    @Patch(":id/assign/:userId")
    assignTaskToUser(@Param("id", ParseIntPipe) id: number, @Param("userId", ParseIntPipe) userId: number) {
        return this.taskService.assignToExistingUser(id, userId);
    }

    @Patch(":id/retrieve/:userId")
    retrieveTaskFromUser(@Param("id", ParseIntPipe) id: number, @Param("userId", ParseIntPipe) userId: number) {
        return this.taskService.retrieveTask(id, userId);
    }

    @Patch(":id")
    updateTask(@Param("id", ParseIntPipe) id: number, @Body() updateTaskDto: UpdateTaskDto) {
        return this.taskService.update(id, updateTaskDto);
    }

    @Delete(":id")
    deleteTask(@Param('id', ParseIntPipe) id: number) {
        return this.taskService.delete(id);
    }
}
