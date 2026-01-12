import { Component, inject, OnInit } from '@angular/core';
import { TaskService } from '../core/services/task.service';
import { Task } from '../core/services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  private taskService = inject(TaskService)

  // constructor(private readonly taskService: TaskService) { }

  ngOnInit(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  markComplete(taskId: number): void {
    this.taskService.completeTask(taskId);
  }
}