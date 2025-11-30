import { Injectable } from '@angular/core';

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private currentId = 1;

  constructor() {
    this.loadTodos();
  }

  getTodos(): Todo[] {
    return this.todos;
  }

  addTodo(title: string): void {
    if (title.trim()) {
      const newTodo: Todo = {
        id: this.currentId++,
        title: title.trim(),
        completed: false,
        createdAt: new Date()
      };
      this.todos.push(newTodo);
      this.saveTodos();
    }
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.saveTodos();
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    this.saveTodos();
  }

  getTodosByFilter(filter: 'all' | 'active' | 'completed'): Todo[] {
    switch (filter) {
      case 'active':
        return this.todos.filter(todo => !todo.completed);
      case 'completed':
        return this.todos.filter(todo => todo.completed);
      default:
        return this.todos;
    }
  }

  getActiveTodosCount(): number {
    return this.todos.filter(todo => !todo.completed).length;
  }

  private saveTodos(): void {
    localStorage.setItem('todos', JSON.stringify(this.todos));
    localStorage.setItem('currentId', this.currentId.toString());
  }

  private loadTodos(): void {
    const savedTodos = localStorage.getItem('todos');
    const savedId = localStorage.getItem('currentId');

    if (savedTodos) {
      this.todos = JSON.parse(savedTodos);
    }

    if (savedId) {
      this.currentId = parseInt(savedId, 10);
    }
  }
}
