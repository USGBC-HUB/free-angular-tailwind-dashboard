import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task, ColumnStatus, INITIAL_TASKS } from '../models/kanban.model';

@Injectable({
  providedIn: 'root'
})
export class KanbanService {
  private tasksSubject = new BehaviorSubject<Task[]>(INITIAL_TASKS);
  tasks$ = this.tasksSubject.asObservable();

  get tasks(): Task[] {
    return this.tasksSubject.value;
  }

  addTask(task: Omit<Task, 'id'>): void {
    const newTask: Task = { ...task, id: Date.now().toString() };
    this.tasksSubject.next([...this.tasksSubject.value, newTask]);
  }

  updateTask(updated: Task): void {
    const tasks = this.tasksSubject.value.map(t =>
      t.id === updated.id ? updated : t
    );
    this.tasksSubject.next(tasks);
  }

  moveTask(taskId: string, newStatus: ColumnStatus, newIndex: number): void {
    const tasks = [...this.tasksSubject.value];
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const task = { ...tasks[taskIndex], status: newStatus };
    tasks.splice(taskIndex, 1);

    const tasksInNewStatus = tasks.filter(t => t.status === newStatus);
    const clampedIndex = Math.min(newIndex, tasksInNewStatus.length);

    if (clampedIndex >= tasksInNewStatus.length) {
      const lastSameStatus = tasks.length > 0
        ? tasks.reduce((last, t, i) => t.status === newStatus ? i : last, -1)
        : -1;
      const insertAt = lastSameStatus === -1 ? tasks.length : lastSameStatus + 1;
      tasks.splice(insertAt, 0, task);
    } else {
      const targetTask = tasksInNewStatus[clampedIndex];
      const targetIndex = tasks.indexOf(targetTask);
      tasks.splice(targetIndex, 0, task);
    }

    this.tasksSubject.next(tasks);
  }

  reorderTask(taskId: string, direction: 'up' | 'down'): void {
    const tasks = [...this.tasksSubject.value];
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    const sameStatusTasks = tasks.filter(t => t.status === task.status);
    const posInStatus = sameStatusTasks.findIndex(t => t.id === taskId);

    if (direction === 'up' && posInStatus <= 0) return;
    if (direction === 'down' && posInStatus >= sameStatusTasks.length - 1) return;

    const swapTarget = direction === 'up'
      ? sameStatusTasks[posInStatus - 1]
      : sameStatusTasks[posInStatus + 1];

    const taskGlobalIndex = tasks.indexOf(task);
    const swapGlobalIndex = tasks.indexOf(swapTarget);

    tasks[taskGlobalIndex] = swapTarget;
    tasks[swapGlobalIndex] = task;

    this.tasksSubject.next(tasks);
  }

  getTasksByStatus(status: ColumnStatus): Task[] {
    return this.tasksSubject.value.filter(t => t.status === status);
  }
}
