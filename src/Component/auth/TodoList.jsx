// components/TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';
import { CheckCircle2 } from 'lucide-react';

export default function TodoList({
  filteredTodos, filter, toggleTodo, deleteTodo, startEdit,
  editingId, editText, setEditText, editDescription, setEditDescription, editDueDate, setEditDueDate, cancelEdit, saveEdit,
  isDueSoon, isOverdue, formatCompletedDate
}) {
  const getEmptyMessage = () => {
    if (filter === 'all') return { title: 'No tasks yet', text: 'Add your first task to get started!' };
    if (filter === 'active') return { title: 'No active tasks', text: 'All tasks are completed!' };
    if (filter === 'completed') return { title: 'No completed tasks', text: 'Complete some tasks to see them here.' };
    return { title: 'No tasks found', text: 'Try changing your filter.' };
  };

  const { title, text } = getEmptyMessage();

  return (
    <div className="space-y-2">
      {filteredTodos.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <CheckCircle2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
          <p className="text-gray-600">{text}</p>
        </div>
      ) : (
        filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
            startEdit={startEdit}
            isEditing={editingId === todo.id}
            editText={editText}
            setEditText={setEditText}
            editDescription={editDescription}
            setEditDescription={setEditDescription}
            editDueDate={editDueDate}
            setEditDueDate={setEditDueDate}
            cancelEdit={cancelEdit}
            saveEdit={saveEdit}
            isDueSoon={isDueSoon}
            isOverdue={isOverdue}
            formatCompletedDate={formatCompletedDate}
          />
        ))
      )}
    </div>
  );
}