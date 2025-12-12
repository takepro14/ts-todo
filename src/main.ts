type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

type Filter = 'all' | 'active' | 'completed';

class TodoApp {
  private todos: Todo[] = [];
  private currentFilter: Filter = 'all';
  private addButton: HTMLButtonElement;
  private todoInput: HTMLInputElement;
  private todoList: HTMLUListElement;
  private filterButtons: NodeListOf<HTMLButtonElement>;

  constructor() {
    this.addButton = document.getElementById('add-button') as HTMLButtonElement;
    this.todoInput = document.getElementById('todo-input') as HTMLInputElement;
    this.todoList = document.getElementById('todo-list') as HTMLUListElement;
    this.filterButtons = document.querySelectorAll(
      '.filters button'
    ) as NodeListOf<HTMLButtonElement>;

    this.setupEventListeners();
    this.renderTodos();
  }

  private setupEventListeners(): void {
    this.addButton.addEventListener('click', () => this.handleAddTodo());

    this.todoInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handleAddTodo();
      }
    });

    this.filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter') as Filter;
        this.setFilter(filter);
      });
    });
  }

  private getFilteredTodos(): Todo[] {
    switch (this.currentFilter) {
      case 'active':
        return this.todos.filter((todo) => !todo.completed);
      case 'completed':
        return this.todos.filter((todo) => todo.completed);
      default:
        return this.todos;
    }
  }

  private handleAddTodo(): void {
    const title = this.todoInput.value.trim();
    if (title) {
      const todo: Todo = {
        id: Date.now(),
        title,
        completed: false
      };
      this.todos.push(todo);
      this.todoInput.value = '';
      this.renderTodos();
    }
  }

  private toggleTodo(id: number): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.renderTodos();
    }
  }

  private deleteTodo(id: number): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    this.renderTodos();
  }

  private setFilter(filter: Filter): void {
    this.currentFilter = filter;
    this.updateFilterButtons();
    this.renderTodos();
  }

  private updateFilterButtons(): void {
    this.filterButtons.forEach((btn) => {
      const filter = btn.getAttribute('data-filter') as Filter;
      btn.style.fontWeight = filter === this.currentFilter ? 'bold' : 'normal';
    });
  }

  private renderTodos(): void {
    this.todoList.innerHTML = '';
    const filteredTodos = this.getFilteredTodos();

    if (filteredTodos.length === 0) {
      this.renderEmptyMessage();
      return;
    }

    filteredTodos.forEach((todo) => {
      const todoItem = this.createTodoItem(todo);
      this.todoList.appendChild(todoItem);
    });
  }

  private renderEmptyMessage(): void {
    const li = document.createElement('li');
    li.textContent = this.getEmptyMessage();
    li.style.color = '#999';
    this.todoList.appendChild(li);
  }

  private getEmptyMessage(): string {
    switch (this.currentFilter) {
      case 'all':
        return 'Todoがありません';
      case 'active':
        return '未完了のTodoがありません';
      case 'completed':
        return '完了済みのTodoがありません';
    }
  }

  private createTodoItem(todo: Todo): HTMLLIElement {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const checkbox = this.createCheckbox(todo);
    const span = this.createTodoTitle(todo);
    const deleteButton = this.createDeleteButton(todo.id);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteButton);

    return li;
  }

  private createCheckbox(todo: Todo): HTMLInputElement {
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => {
      this.toggleTodo(todo.id);
    });
    return checkbox;
  }

  private createTodoTitle(todo: Todo): HTMLSpanElement {
    const span = document.createElement('span');
    span.textContent = todo.title;
    if (todo.completed) {
      span.style.textDecoration = 'line-through';
      span.style.color = '#999';
    }
    return span;
  }

  private createDeleteButton(todoId: number): HTMLButtonElement {
    const deleteButton = document.createElement('button');
    deleteButton.textContent = '削除';
    deleteButton.addEventListener('click', () => {
      this.deleteTodo(todoId);
    });
    return deleteButton;
  }
}

new TodoApp();
