import  { IsEnum, IsOptional, IsString } from 'class-validator';

export enum TaskStatus {
    PENDING = 'PENDING',
    IN_PROGRESS = 'IN_PROGRESS',
    DONE = 'DONE',
}

export class UpdateTaskDTO {
  @IsOptional()
  @IsString()  
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;
  
  @IsOptional()
  @IsEnum(TaskStatus)
  @IsString()
  status?: TaskStatus; // Assuming status is a string, could be an enum
}