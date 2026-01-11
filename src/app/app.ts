import { Component, inject, OnInit } from '@angular/core';
import { TodosStore } from './store/todos.store';
import { JsonPipe } from '@angular/common';
import { TodosList } from './todos-list/todos-list';
import { MatProgressSpinner, ProgressSpinnerMode } from '@angular/material/progress-spinner'

@Component({
  selector: 'app-root',
  imports: [JsonPipe, TodosList, MatProgressSpinner],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  store = inject(TodosStore);

  ngOnInit(): void {
    this.loadTodos().then(() => console.log("Todos loaded"))
  }

  async loadTodos() {
    await this.store.loadAll();
  }
}
