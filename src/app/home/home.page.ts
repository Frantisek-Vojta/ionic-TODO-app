import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonIcon,
  IonList,
  IonItem,
  IonCheckbox,
  IonLabel,
  IonChip,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonButtons,
  IonFab,
  IonFabButton
} from '@ionic/angular/standalone';
import {
  addCircle,
  close,
  trash,
  today,
  add,
  checkmarkDone
} from 'ionicons/icons';
import { addIcons } from 'ionicons';
import { Todo, TodoService } from '../services/todo.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonInput,
    IonButton,
    IonIcon,
    IonList,
    IonItem,
    IonCheckbox,
    IonLabel,
    IonChip,
    IonItemSliding,
    IonButtons,
    IonFab,
    IonFabButton
  ]
})
export class HomePage implements OnInit {
  todos: Todo[] = [];
  newTodoTitle = '';
  currentFilter: 'all' | 'active' | 'completed' = 'all';
  currentDate = new Date();

  private todoService = inject(TodoService);

  constructor() {
    // Přidání ikon
    addIcons({
      addCircle,
      close,
      trash,
      today,
      add,
      checkmarkDone
    });
    console.log('HomePage constructor called');
  }

  ngOnInit() {
    console.log('HomePage ngOnInit called');
    this.loadTodos();
  }

  loadTodos() {
    this.todos = this.todoService.getTodosByFilter(this.currentFilter);
    console.log('Todos loaded:', this.todos);
  }

  addTodo() {
    console.log('Adding todo:', this.newTodoTitle);
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle);
      this.newTodoTitle = '';
      this.loadTodos();
    }
  }

  toggleTodo(id: number) {
    console.log('Toggling todo:', id);
    this.todoService.toggleTodo(id);
    this.loadTodos();
  }

  deleteTodo(id: number) {
    console.log('Deleting todo:', id);
    this.todoService.deleteTodo(id);
    this.loadTodos();
  }

  setFilter(filter: 'all' | 'active' | 'completed') {
    console.log('Setting filter:', filter);
    this.currentFilter = filter;
    this.loadTodos();
  }

  getTodoCount(): number {
    return this.todoService.getActiveTodosCount();
  }

  clearCompleted() {
    const completedTodos = this.todoService.getTodos().filter(todo => todo.completed);
    completedTodos.forEach(todo => this.todoService.deleteTodo(todo.id));
    this.loadTodos();
  }

  focusInput() {
    // Pro jednoduchost pouze vymažeme input
    // Pro skutečné focusování bychom potřebovali ViewChild
    this.newTodoTitle = '';
  }
}
