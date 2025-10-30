// components/TodoItem.jsx
import React from 'react';
import { Check, Trash2, Edit2, X } from 'lucide-react';

export default function TodoItem({
  todo, toggleTodo, deleteTodo, startEdit,
  isEditing, editText, setEditText, editDescription, setEditDescription, editDueDate, setEditDueDate, cancelEdit, saveEdit,
  isDueSoon, isOverdue, formatCompletedDate
}) {
  const statusClasses = isOverdue(todo.dueDate) ? 'border-l-4 border-red-500' :
                        isDueSoon(todo.dueDate) ? 'border-l-4 border-yellow-500' : '';

  const DueDateInfo = ({ todo }) => {
    if (!todo.dueDate) return null;

    // Use the custom utility function for formatting
    const dueText = formatCompletedDate(todo.dueDate); 
    let tag = null;

    if (todo.completed) {
      tag = <span className="text-xs text-green-600">Completed: {formatCompletedDate(todo.completedAt)}</span>;
    } else if (isOverdue(todo.dueDate)) {
      tag = <span className="text-xs font-semibold text-red-600 flex items-center gap-1">Overdue: {dueText}</span>;
    } else if (isDueSoon(todo.dueDate)) {
      tag = <span className="text-xs font-semibold text-yellow-600 flex items-center gap-1">Due Soon: {dueText}</span>;
    } else {
      tag = <span className="text-xs text-gray-500">Due: {dueText}</span>;
    }

    return <div className="mt-1">{tag}</div>;
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow ${statusClasses}`}
    >
      {isEditing ? (
        <div className="space-y-3">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && saveEdit(todo.id)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            autoFocus
          />
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Description..."
            rows="2"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Due Date
            </label>
            <input
              type="datetime-local"
              value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => saveEdit(todo.id)}
              className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4" />
              Save
            </button>
            <button
              onClick={cancelEdit}
              className="flex-1 px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-4">
          <button
            onClick={() => toggleTodo(todo.id)}
            className={`flex-shrink-0 w-6 h-6 mt-1 rounded border-2 flex items-center justify-center transition-colors ${
              todo.completed ? 'bg-blue-600 border-blue-600' : 'border-gray-300 hover:border-blue-600'
            }`}
          >
            {todo.completed && <Check className="w-4 h-4 text-white" />}
          </button>
          <div className="flex-1">
            <div className={`font-medium ${todo.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
              {todo.text}
            </div>
            {todo.description && (
              <p className={`text-sm mt-1 ${todo.completed ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                {todo.description}
              </p>
            )}
            <DueDateInfo todo={todo} />
          </div>
          <div className="flex-shrink-0 flex items-center gap-2">
            
            {/* ⬅️ CONDITIONALLY RENDERED EDIT BUTTON */}
            {!todo.completed && (
              <button
                onClick={() => startEdit(todo.id, todo.text, todo.description, todo.dueDate)}
                className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-blue-50 transition-colors"
                title="Edit Task" // Added a descriptive title
              >
                <Edit2 className="w-4 h-4" />
              </button>
            )}
            
            <button
              onClick={() => deleteTodo(todo.id)}
              className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
              title="Delete Task"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}