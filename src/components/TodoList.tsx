
import { useState, useEffect } from "react";
import { Plus, Check, X, List } from "lucide-react";
import { Button } from "./Button/Button";
import { Input } from "./Input/Input";

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState("");

  // Load todos from storage on mount
  useEffect(() => {
    const loadTodos = async () => {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        try {
          const result = await chrome.storage.sync.get(['todos']);
          if (result.todos) {
            setTodos(result.todos);
          }
        } catch (error) {
          const savedTodos = localStorage.getItem('todos');
          if (savedTodos) {
            setTodos(JSON.parse(savedTodos));
          }
        }
      } else {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
          setTodos(JSON.parse(savedTodos));
        }
      }
    };
    loadTodos();
  }, []);

  // Save todos to storage whenever todos change
  useEffect(() => {
    const saveTodos = async () => {
      if (typeof chrome !== 'undefined' && chrome.storage) {
        try {
          await chrome.storage.sync.set({ todos });
        } catch (error) {
          localStorage.setItem('todos', JSON.stringify(todos));
        }
      } else {
        localStorage.setItem('todos', JSON.stringify(todos));
      }
    };
    
    if (todos.length > 0) {
      saveTodos();
    }
  }, [todos]);

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo: Todo = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        createdAt: new Date(),
      };
      setTodos([todo, ...todos]);
      setNewTodo("");
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div className="space-y-4">
      {/* Add new todo */}
      <div className="flex gap-2">
        <Input
          placeholder="Agregar nueva tarea..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={handleKeyPress}
          className="bg-white/10 backdrop-blur-md border-white/30 text-white placeholder:text-white/60"
        />
        <Button
          onClick={addTodo}
          className="bg-white/20 backdrop-blur-md border-white/30 text-white hover:bg-white/30"
        >
          <Plus size={16} />
        </Button>
      </div>

      {/* Todo list */}
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {todos.length === 0 ? (
          <div className="text-center text-white/60 py-8">
            <List size={24} className="mx-auto mb-2 opacity-50" />
            <p>No hay tareas. ¡Agrega una nueva!</p>
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center gap-3 p-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 ${
                todo.completed ? 'opacity-60' : ''
              }`}
            >
              <Button
                onClick={() => toggleTodo(todo.id)}
                variant="ghost"
                size="sm"
                className={`p-1 h-6 w-6 rounded-full border-2 ${
                  todo.completed
                    ? 'bg-green-500 border-green-500 text-white'
                    : 'border-white/40 text-white hover:border-white/60'
                }`}
              >
                {todo.completed && <Check size={12} />}
              </Button>
              
              <span
                className={`flex-1 text-white ${
                  todo.completed ? 'line-through opacity-60' : ''
                }`}
              >
                {todo.text}
              </span>
              
              <Button
                onClick={() => deleteTodo(todo.id)}
                variant="ghost"
                size="sm"
                className="p-1 h-6 w-6 text-red-400 hover:text-red-300 hover:bg-red-500/20"
              >
                <X size={12} />
              </Button>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      {todos.length > 0 && (
        <div className="text-xs text-white/60 text-center">
          {todos.filter(t => !t.completed).length} pendientes, {todos.filter(t => t.completed).length} completadas
        </div>
      )}
    </div>
  );
};

export default TodoList;
