import { useState, useEffect } from 'react';

const TODO_STORAGE_KEY = 'todoAppTodos';

/**
 * Custom hook to manage todo state and sync it with Local Storage.
 * @returns {object} Contains the todos array and functions to modify it.
 */
const useTodoStorage = () => {
  // 1. Initialize state from Local Storage
  const [todos, setTodos] = useState(() => {
    try {
      const storedTodos = localStorage.getItem(TODO_STORAGE_KEY);
      // If data exists, parse it; otherwise, return an empty array.
      return storedTodos ? JSON.parse(storedTodos) : [];
    } catch (error) {
      console.error("Error reading todos from local storage:", error);
      return []; // Return empty array on error
    }
  });

  // 2. Effect to save todos to Local Storage whenever 'todos' state changes
  useEffect(() => {
    try {
      // Convert the todos array to a JSON string before saving
      localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      // Handle potential security errors or storage capacity limits
      console.error("Error writing todos to local storage:", error);
    }
  }, [todos]);

  // Public functions to modify todos
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(), // Use timestamp as a unique ID
      text,
      completed: false,
    };
    // Add new todo to the beginning of the list
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) => 
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => 
      prevTodos.filter(todo => todo.id !== id)
    );
  };

  return { todos, addTodo, toggleTodo, deleteTodo };
};

export default useTodoStorage;