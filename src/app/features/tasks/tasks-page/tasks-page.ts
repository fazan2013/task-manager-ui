import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { TaskList } from '../task-list/task-list';
import { TaskForm } from '../task-form/task-form';
import { Task } from '../../../shared/models/task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatSnackBarModule,
    TaskList,
    TaskForm
  ],
  templateUrl: './tasks-page.html',
  styleUrls: ['./tasks-page.scss']
})
export class TasksPage implements OnInit {
  tasks: Task[] = [];
  selectedTask: Task | null = null;
  isLoading = false;

  constructor(
    private taskService: TaskService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(filter?: { search?: string; status?: boolean | null; sortBy?: string }): void {
    this.isLoading = true;

    this.taskService
      .getTasks(filter?.search, filter?.sortBy, filter?.status ?? undefined)
      .subscribe({
        next: tasks => {
          this.tasks = tasks;
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.snackBar.open('Failed to load tasks', 'Close', { duration: 3000 });
        }
      });
  }

  onTaskSelected(task: Task): void {
    this.selectedTask = { ...task };
  }

  onCreateTask(data: any): void {
    this.taskService.createTask(data).subscribe({
      next: () => {
        this.snackBar.open('Task created', 'Close', { duration: 2000 });
        this.selectedTask = null;
        this.loadTasks();
      },
      error: () => this.snackBar.open('Create failed', 'Close', { duration: 3000 })
    });
  }

  onUpdateTask(data: any): void {
    if (!this.selectedTask) return;

    this.taskService.updateTask(this.selectedTask.id, data).subscribe({
      next: () => {
        this.snackBar.open('Task updated', 'Close', { duration: 2000 });
        this.selectedTask = null;
        this.loadTasks();
      },
      error: () => this.snackBar.open('Update failed', 'Close', { duration: 3000 })
    });
  }

  onDeleteTask(): void {
    if (!this.selectedTask) return;
    if (!confirm('Delete this task?')) return;

    this.taskService.deleteTask(this.selectedTask.id).subscribe({
      next: () => {
        this.snackBar.open('Task deleted', 'Close', { duration: 2000 });
        this.selectedTask = null;
        this.loadTasks();
      },
      error: () => this.snackBar.open('Delete failed', 'Close', { duration: 3000 })
    });
  }

  onFilterChanged(filter: { search?: string; status?: boolean | null; sortBy?: string }): void {
    this.loadTasks(filter);
  }

  onClearSelection(): void {
    this.selectedTask = null;
  }
}
