import { Injectable } from '@nestjs/common';
import { CreateTaskDTO } from './tasksDTO/create-task.dto';


export enum TaskStatus {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    DONE = 'DONE',
}

const Tasks = [
    {
        id: 1,
        title: 'Task 1',
        description: 'This is task 1',
        status: TaskStatus.PENDING,
    },
    {
        id: 2,
        title: 'Task 2',
        description: 'This is task 2',
        status: TaskStatus.IN_PROGRESS,
    },
    {
        id: 3,
        title: 'Task 3',
        description: 'This is task 3',
        status: TaskStatus.DONE,
    },
];


@Injectable()
export class TasksService {
    getTasks(): any {
        return Tasks;
    }

    getTaskById(id: number) {
        return Tasks.find(task => task.id === id);
    }

    createTask(createTaskDto): CreateTaskDTO {
        const newTask = {
            id: Tasks.length + 1,
            ...createTaskDto,
            status: TaskStatus.PENDING, // Default status
        };
        Tasks.push(newTask);
        return newTask;
    }

    deleteTask(id: number) {
        const index = Tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            Tasks.splice(index, 1);
            return { message: `Task with ID ${id} has been deleted` };
        } else {
            return { message: `Task with ID ${id} not found` };
        }
    }

    updateTask(id: number, updateTaskDto) {
        const task = Tasks.find(task => task.id === id);
        if (task) {
            Object.assign(task, updateTaskDto);
            return task;
        } else {
            return { message: `Task with ID ${id} not found` };
        }
    }
}
