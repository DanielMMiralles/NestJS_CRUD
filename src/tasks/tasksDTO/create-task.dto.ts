export class CreateTaskDTO {
  id: number;
  title: string;
  description: string;
  status: string; // Assuming status is a string, could be an enum
}