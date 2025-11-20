import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerToggle, MatDateRangeInput } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

import { Task } from '../../../shared/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.scss']
})
export class TaskForm implements OnChanges {
  @Input() selectedTask: Task | null = null;

  @Output() createTask = new EventEmitter<any>();
  @Output() updateTask = new EventEmitter<any>();
  @Output() deleteTask = new EventEmitter<void>();
  @Output() clearSelection = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      description: [''],
      dueDate: [null],
      isCompleted: [false],
      priority: [0, [Validators.required]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedTask']) {
      if (this.selectedTask) {
        this.form.patchValue({
          title: this.selectedTask.title,
          description: this.selectedTask.description,
          dueDate: this.selectedTask.dueDate ? new Date(this.selectedTask.dueDate) : null,
          isCompleted: this.selectedTask.isCompleted,
          priority: this.selectedTask.priority
        });
      } else {
        this.form.reset({
          title: '',
          description: '',
          dueDate: null,
          isCompleted: false,
          priority: 0
        });
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.value;
    const payload = {
      title: value.title,
      description: value.description,
      dueDate: value.dueDate,
      isCompleted: value.isCompleted,
      priority: value.priority
    };

    if (this.selectedTask) {
      this.updateTask.emit(payload);
    } else {
      this.createTask.emit(payload);
    }
  }

  onDelete(): void {
    this.deleteTask.emit();
  }

  onClear(): void {
    this.clearSelection.emit();
  }
}
