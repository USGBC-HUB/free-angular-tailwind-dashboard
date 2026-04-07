import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  KanbanTask,
  TaskStatus,
  INITIAL_TASKS,
} from '../models/kanban.model';

@Injectable({ providedIn: 'root' })
export class KanbanService {
  private tasksSubject = new BehaviorSubject<KanbanTask[]>(INITIAL_TASKS);
  tasks$ = this.tasksSubject.asObservable();

  private idCounter = INITIAL_TASKS.length + 1;

  getTasksByStatus(status: TaskStatus): Observable<KanbanTask[]> {
    return this.tasks$.pipe(
      map((tasks) => tasks.filter((t) => t.status === status))
    );
  }

  addTask(task: Omit<KanbanTask, 'id'>): void {
    if (!task.title || !task.title.trim()) {
      return;
    }

    const newTask: KanbanTask = {
      ...task,
      id: String(this.idCounter++),
    };

    this.tasksSubject.next([...this.tasksSubject.value, newTask]);
  }

  updateTask(id: string, changes: Partial<Omit<KanbanTask, 'id'>>): void {
    const tasks = this.tasksSubject.value;
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      return;
    }

    const updated = [...tasks];
    updated[index] = { ...updated[index], ...changes };
    this.tasksSubject.next(updated);
  }

  moveTask(taskId: string, targetStatus: TaskStatus): void {
    const tasks = this.tasksSubject.value;
    const task = tasks.find((t) => t.id === taskId);
    if (!task || task.status === targetStatus) {
      return;
    }

    this.updateTask(taskId, { status: targetStatus });
  }

  reorderTask(taskId: string, direction: 'up' | 'down'): void {
    const tasks = this.tasksSubject.value;
    const task = tasks.find((t) => t.id === taskId);
    if (!task) {
      return;
    }

    const columnTasks = tasks.filter((t) => t.status === task.status);
    const columnIndex = columnTasks.findIndex((t) => t.id === taskId);

    if (direction === 'up' && columnIndex === 0) {
      return;
    }
    if (direction === 'down' && columnIndex === columnTasks.length - 1) {
      return;
    }

    const swapTarget =
      direction === 'up'
        ? columnTasks[columnIndex - 1]
        : columnTasks[columnIndex + 1];

    const globalIndexA = tasks.findIndex((t) => t.id === taskId);
    const globalIndexB = tasks.findIndex((t) => t.id === swapTarget.id);

    const updated = [...tasks];
    updated[globalIndexA] = tasks[globalIndexB];
    updated[globalIndexB] = tasks[globalIndexA];
    this.tasksSubject.next(updated);
  }

  getTaskById(id: string): KanbanTask | undefined {
    return this.tasksSubject.value.find((t) => t.id === id);
  }
}
