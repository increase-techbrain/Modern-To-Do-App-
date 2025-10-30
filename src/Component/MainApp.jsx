// components/MainApp.jsx
import React from 'react';
import TodoHeader from './auth/TodoHeader';
import TodoState from './auth/TodoState';
import AddTodoForm from './auth/AddTodoForm';
import TodoList from './auth/TodoList';

export default function MainApp({
  currentUserName, handleLogout, currentDateTime, formatDateTime,
  completedCount, activeCount, totalCount,
  newTodo, setNewTodo, newDescription, setNewDescription, newDueDate, setNewDueDate, addTodo,
  filter, setFilter, filteredTodos, toggleTodo, deleteTodo, startEdit,
  editingId, editText, setEditText, editDescription, setEditDescription, editDueDate, setEditDueDate, cancelEdit, saveEdit,
  isDueSoon, isOverdue, formatCompletedDate
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <TodoHeader
        currentUserName={currentUserName}
        handleLogout={handleLogout}
        currentDateTime={currentDateTime}
        formatDateTime={formatDateTime}
      />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <TodoState
          completedCount={completedCount}
          activeCount={activeCount}
          totalCount={totalCount}
        />

        <AddTodoForm
          newTodo={newTodo}
          setNewTodo={setNewTodo}
          newDescription={newDescription}
          setNewDescription={setNewDescription}
          newDueDate={newDueDate}
          setNewDueDate={setNewDueDate}
          addTodo={addTodo}
        />

        <div className="flex gap-2 mb-4">
          {/* Filter Buttons */}
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            All Tasks ({totalCount})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'active' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === 'completed' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            Completed ({completedCount})
          </button>
        </div>

        <TodoList
          filteredTodos={filteredTodos}
          filter={filter}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          startEdit={startEdit}
          editingId={editingId}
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
      </main>
    </div>
  );
}