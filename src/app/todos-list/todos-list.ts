import { Component, effect, inject, viewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonToggleChange, MatButtonToggleGroup, MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatListModule } from '@angular/material/list'
import { TodosFilter, TodosStore } from '../store/todos.store';
import { MatButtonModule } from '@angular/material/button';
import { NgStyle } from '@angular/common';


@Component({
  selector: 'app-todos-list',
  imports: [MatFormFieldModule, MatIconModule, MatInputModule, MatButtonToggleModule, MatListModule, MatButtonModule, NgStyle],
  templateUrl: './todos-list.html',
  styleUrl: './todos-list.scss',
})
export class TodosList {
  filter = viewChild.required(MatButtonToggleGroup);
  store = inject(TodosStore);

  constructor() {
    effect(() => {
      const filter = this.filter();
      filter.value = this.store.filter();
    })
  }

  async onAddTodo(value: string) {
    await this.store.addTodo(value);
  }

  async onDeleteTodo(id: string, $event: MouseEvent) {
    $event.stopPropagation();
    await this.store.deleteTodo(id);
  }

  async onToggleTodo(id: string, completed: boolean) {
    await this.store.updateTodo(id, completed);
  }

  onFilterTodos(event: MatButtonToggleChange) {
    const filter = event.value as TodosFilter;
    this.store.updateFilter(filter);
  }
}
