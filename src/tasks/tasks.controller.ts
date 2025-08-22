import { Controller, Get, Post, Body, Delete, Param, Patch } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDTO } from './tasksDTO/create-task.dto';
import { UpdateTaskDTO } from './tasksDTO/update-task.dto';

@Controller('tasks')
export class TasksController {
    constructor(private TasksService: TasksService) {
        // You can inject the service here if needed
    }

    @Get()
    getTasks(): string {
        return this.TasksService.getTasks();
    }

    @Get(':id')
    getTaskById(@Param('id') id: string) {
        const idInt = parseInt(id); 
        return this.TasksService.getTaskById(idInt);
    }

    @Post()
    createTask(@Body() createTaskDto : CreateTaskDTO) {
        return this.TasksService.createTask(createTaskDto);
    }

    @Delete(':id')
    deleteTask(@Param('id') id : string) {
        const idInt = parseInt(id); 
        return this.TasksService.deleteTask(idInt);
    }

    @Patch(':id')
    updateTask(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDTO){
        const idInt = parseInt(id);
        return this.TasksService.updateTask(idInt, updateTaskDto);
    }
}
