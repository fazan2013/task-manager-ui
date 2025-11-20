import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Task } from '../../../shared/models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.scss']
})
export class TaskList implements OnChanges {
  @Input() tasks: Task[] = [];
  @Input() loading = false;

  @Output() taskSelected = new EventEmitter<Task>();
  @Output() filterChanged = new EventEmitter<{ search?: string; status?: boolean | null; sortBy?: string }>();

  displayedColumns: string[] = ['title', 'dueDate', 'priority', 'isCompleted', 'actions'];
  dataSource = new MatTableDataSource<Task>([]);

  searchText = '';
  statusFilter: boolean | null = null;
  sortBy: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tasks']) {
      this.dataSource.data = this.tasks;
    }
  }

  onSelect(task: Task): void {
    this.taskSelected.emit(task);
  }

  onSearchChange(): void {
    this.emitFilter();
  }

  onStatusChange(value: string): void {
    if (value === 'all') this.statusFilter = null;
    else if (value === 'completed') this.statusFilter = true;
    else if (value === 'pending') this.statusFilter = false;
    this.emitFilter();
  }

  onSortChange(value: string): void {
    this.sortBy = value;
    this.emitFilter();
  }

  private emitFilter(): void {
    this.filterChanged.emit({
      search: this.searchText,
      status: this.statusFilter,
      sortBy: this.sortBy
    });
  }
}
