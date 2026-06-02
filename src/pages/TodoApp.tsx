import React, { useState, useEffect } from 'react';
import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import TodoStats from '@/components/TodoStats';
import { useTodoStorage } from '@/hooks/useTodoStorage';
import type { Todo } from '@/types/todo';

function TodoApp() {
  const { todos, addTodo, deleteTodo, updateTodo, clearCompleted } = useTodoStorage();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = (title: string) => {
    addTodo(title);
  };

  const handleToggleTodo = (id: string) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      updateTodo(id, { ...todo, completed: !todo.completed });
    }
  };

  const handleEditTodo = (id: string, title: string) => {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
      updateTodo(id, { ...todo, title });
    }
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodo(id);
  };

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Todos</h1>
          <p className="text-gray-600">Stay organized and productive</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <TodoForm onAddTodo={handleAddTodo} />
          </div>

          <div className="p-6">
            <TodoStats
              activeCount={activeCount}
              completedCount={completedCount}
              total={todos.length}
            />
          </div>

          <div className="px-6 pb-4">
            <div className="flex gap-2 mb-6">
              {(['all', 'active', 'completed'] as const).map((filterType) => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    filter === filterType
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </button>
              ))}
            </div>

            {filteredTodos.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  {filter === 'all' && 'No todos yet. Create one to get started!'}
                  {filter === 'active' && 'No active todos. Great job!'}
                  {filter === 'completed' && 'No completed todos yet.'}
                </p>
              </div>
            ) : (
              <TodoList
                todos={filteredTodos}
                onToggleTodo={handleToggleTodo}
                onEditTodo={handleEditTodo}
                onDeleteTodo={handleDeleteTodo}
              />
            )}
          </div>

          {completedCount > 0 && (
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <button
                onClick={clearCompleted}
                className="w-full px-4 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg font-medium transition-colors"
              >
                Clear Completed ({completedCount})
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoApp;