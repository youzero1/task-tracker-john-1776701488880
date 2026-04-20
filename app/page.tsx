'use client';

import { useState } from 'react';
import TodoList from '@/components/TodoList';
import TodoInput from '@/components/TodoInput';
import FilterBar from '@/components/FilterBar';

export type FilterType = 'all' | 'active' | 'completed';

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100 flex items-start justify-center pt-16 pb-16 px-4">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 mb-2 tracking-tight">
            My Todos
          </h1>
          <p className="text-gray-500 text-sm">
            {activeCount === 0 && todos.length > 0
              ? '🎉 All tasks completed!'
              : activeCount === 0
              ? 'Add a task to get started'
              : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-violet-100 overflow-hidden">
          {/* Input */}
          <div className="p-6 border-b border-gray-100">
            <TodoInput onAdd={addTodo} />
          </div>

          {/* Filter Bar */}
          {todos.length > 0 && (
            <div className="px-6 pt-4">
              <FilterBar
                filter={filter}
                onFilterChange={setFilter}
                activeCount={activeCount}
                completedCount={completedCount}
              />
            </div>
          )}

          {/* Todo List */}
          <div className="px-6 pb-2">
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
            />
          </div>

          {/* Footer */}
          {completedCount > 0 && (
            <div className="px-6 py-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-xs text-gray-400">
                {completedCount} completed
              </span>
              <button
                onClick={clearCompleted}
                className="text-xs text-red-400 hover:text-red-600 font-medium transition-colors duration-200"
              >
                Clear completed
              </button>
            </div>
          )}

          {/* Empty State */}
          {filteredTodos.length === 0 && todos.length > 0 && (
            <div className="py-10 text-center">
              <span className="text-4xl">✨</span>
              <p className="text-gray-400 mt-2 text-sm">
                No {filter === 'active' ? 'active' : 'completed'} tasks
              </p>
            </div>
          )}

          {filteredTodos.length === 0 && todos.length === 0 && (
            <div className="py-12 text-center">
              <span className="text-5xl">📝</span>
              <p className="text-gray-400 mt-3 text-sm font-medium">
                No todos yet. Add one above!
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
