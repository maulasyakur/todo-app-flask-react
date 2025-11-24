export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTodoRequest {
  title: string;
  description: string;
}

// API functions
export const todoApi = {
  createTodo: async (todo: CreateTodoRequest): Promise<Todo> => {
    const response = await fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(todo),
    });

    if (!response.ok) {
      throw new Error("Failed to create todo");
    }

    return response.json();
  },

  getTodos: async (): Promise<Todo[]> => {
    const response = await fetch("http://localhost:5000/api/todos");

    if (!response.ok) {
      throw new Error("Failed to fetch todos");
    }

    return response.json();
  },

  updateTodo: async (id: number, updates: Partial<Todo>): Promise<Todo> => {
    const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });

    if (!response.ok) {
      throw new Error("Failed to update todo");
    }

    return response.json();
  },

  deleteTodo: async (id: number): Promise<void> => {
    const response = await fetch(`http://localhost:5000/api/todos/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete todo");
    }
  },
};
