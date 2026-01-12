import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly tasks: Task[] = [
    { id: 1, title: 'Learn Angular DI', completed: false },
    { id: 2, title: 'Refactor service using inject()', completed: false }
  ];

  getTasks(): Observable<Task[]> {
    return of(this.tasks);
  }

  completeTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = true;
    }
  }
}