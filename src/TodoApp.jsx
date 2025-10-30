// components/TodoApp.jsx
import React, { useState, useEffect } from 'react';
import LandingPage from './Component/LandingPage';
import AuthPage from './Component/AuthPage';
import MainApp from './Component/MainApp';
import NotFoundPage from './Page/NotFoundPage'; // ⬅️ NEW IMPORT
import { CheckCircle2, ListTodo, Target, Zap, Check, Plus, Trash2, LogOut, Edit2, X } from 'lucide-react';

// Exporting Icons for child components to use easily
export { Check, Plus, Trash2, LogOut, CheckCircle2, ListTodo, Target, Zap, Edit2, X };

export default function TodoApp() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState({});
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  // Auth states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [authError, setAuthError] = useState('');

  // Todo states
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newDueDate, setNewDueDate] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editDueDate, setEditDueDate] = useState('');

  useEffect(() => {
    const savedUsers = JSON.parse(sessionStorage.getItem('users') || '{}');
    setUsers(savedUsers);

    const savedUser = JSON.parse(sessionStorage.getItem('currentUser') || 'null');
    if (savedUser) {
      setIsLoggedIn(true);
      setCurrentUser(savedUser);
      setCurrentPage('app');
      loadTodos(savedUser);
    }

    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // --- Utility Functions ---

  const loadTodos = (email) => {
    const userTodos = JSON.parse(sessionStorage.getItem(`todos_${email}`) || '[]');
    setTodos(userTodos);
  };

  const saveTodos = (email, todosToSave) => {
    sessionStorage.setItem(`todos_${email}`, JSON.stringify(todosToSave));
  };

  const getFilteredTodos = () => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  };

  const formatDateTime = (date) => {
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatCompletedDate = (isoString) => {
    const date = new Date(isoString);
    const options = {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
  };

  const isDueSoon = (dueDate) => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const now = new Date();
    const diffTime = due - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 2;
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    const due = new Date(dueDate);
    const now = new Date();
    return due < now;
  };

  // --- Auth Handlers ---
  const handleSignup = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setAuthError('Please fill in all required fields');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signupEmail)) {
      setAuthError('Please enter a valid email address');
      return;
    }

    if (users[signupEmail]) {
      setAuthError('Email already registered. Please login.');
      return;
    }

    const newUsers = {
      ...users,
      [signupEmail]: {
        name: signupName,
        email: signupEmail,
        password: signupPassword,
        phone: signupPhone
      }
    };

    setUsers(newUsers);
    sessionStorage.setItem('users', JSON.stringify(newUsers));

    setIsLoggedIn(true);
    setCurrentUser(signupEmail);
    setCurrentPage('app');
    sessionStorage.setItem('currentUser', JSON.stringify(signupEmail));
    loadTodos(signupEmail);

    setSignupName('');
    setSignupEmail('');
    setSignupPassword('');
    setSignupPhone('');
    setAuthError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setAuthError('Please enter email and password');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(loginEmail)) {
      setAuthError('Please enter a valid email address');
      return;
    }

    const user = users[loginEmail];

    if (!user) {
      setAuthError('No account found. Please sign up first.');
      return;
    }

    if (user.password !== loginPassword) {
      setAuthError('Incorrect password');
      return;
    }

    setIsLoggedIn(true);
    setCurrentUser(loginEmail);
    setCurrentPage('app');
    sessionStorage.setItem('currentUser', JSON.stringify(loginEmail));
    loadTodos(loginEmail);
    setLoginEmail('');
    setLoginPassword('');
    setAuthError('');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage('landing');
    setTodos([]);
    sessionStorage.removeItem('currentUser');
  };

  // --- Todo Handlers ---

  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const updatedTodos = [...todos, {
        id: Date.now(),
        text: newTodo,
        description: newDescription,
        dueDate: newDueDate,
        completed: false,
        completedAt: null
      }];
      setTodos(updatedTodos);
      saveTodos(currentUser, updatedTodos);
      setNewTodo('');
      setNewDescription('');
      setNewDueDate('');
    }
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? {
        ...todo,
        completed: !todo.completed,
        completedAt: !todo.completed ? new Date().toISOString() : null
      } : todo
    );
    setTodos(updatedTodos);
    saveTodos(currentUser, updatedTodos);
  };

  const deleteTodo = (id) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
    saveTodos(currentUser, updatedTodos);
  };

  const startEdit = (id, text, description, dueDate) => {
    setEditingId(id);
    setEditText(text);
    setEditDescription(description || '');
    setEditDueDate(dueDate || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
    setEditDescription('');
    setEditDueDate('');
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      const updatedTodos = todos.map(todo =>
        todo.id === id ? { ...todo, text: editText, description: editDescription, dueDate: editDueDate } : todo
      );
      setTodos(updatedTodos);
      saveTodos(currentUser, updatedTodos);
    }
    setEditingId(null);
    setEditText('');
    setEditDescription('');
    setEditDueDate('');
  };

  // --- Render based on currentPage ---

  if (currentPage === 'landing') {
    return <LandingPage setCurrentPage={setCurrentPage} />;
  }

  if (currentPage === 'signup' || currentPage === 'login') {
    return (
      <AuthPage
        page={currentPage}
        setCurrentPage={setCurrentPage}
        handleLogin={handleLogin}
        handleSignup={handleSignup}
        authError={authError}
        // Login Props
        loginEmail={loginEmail}
        setLoginEmail={setLoginEmail}
        loginPassword={loginPassword}
        setLoginPassword={setLoginPassword}
        // Signup Props
        signupName={signupName}
        setSignupName={setSignupName}
        signupEmail={signupEmail}
        setSignupEmail={setSignupEmail}
        signupPassword={signupPassword}
        setSignupPassword={setSignupPassword}
        signupPhone={signupPhone}
        setSignupPhone={setSignupPhone}
      />
    );
  }

  // --- Not Found Page (404) Handler ---
  // If the currentPage does not match 'landing', 'signup', 'login', or 'app',
  // it is considered an invalid route.
  if (currentPage !== 'app') {
    return <NotFoundPage setCurrentPage={setCurrentPage} />;
  }
  // --- END Not Found Page Handler ---

  // Assumes 'app' page is only rendered when isLoggedIn is true (and user is routed here)
  const filteredTodos = getFilteredTodos();
  const completedCount = todos.filter(t => t.completed).length;
  const activeCount = todos.filter(t => !t.completed).length;
  const totalCount = todos.length;
  const currentUserName = users[currentUser]?.name || currentUser;

  return (
    <MainApp
      // Header Props
      currentUserName={currentUserName}
      handleLogout={handleLogout}
      currentDateTime={currentDateTime}
      formatDateTime={formatDateTime}
      // Stats Props
      completedCount={completedCount}
      activeCount={activeCount}
      totalCount={totalCount}
      // Add Todo Props
      newTodo={newTodo}
      setNewTodo={setNewTodo}
      newDescription={newDescription}
      setNewDescription={setNewDescription}
      newDueDate={newDueDate}
      setNewDueDate={setNewDueDate}
      addTodo={addTodo}
      // Filter & List Props
      filter={filter}
      setFilter={setFilter}
      filteredTodos={filteredTodos}
      toggleTodo={toggleTodo}
      deleteTodo={deleteTodo}
      startEdit={startEdit}
      // Edit Props
      editingId={editingId}
      editText={editText}
      setEditText={setEditText}
      editDescription={editDescription}
      setEditDescription={setEditDescription}
      editDueDate={editDueDate}
      setEditDueDate={setEditDueDate}
      cancelEdit={cancelEdit}
      saveEdit={saveEdit}
      // Todo Item Utilities
      isDueSoon={isDueSoon}
      isOverdue={isOverdue}
      formatCompletedDate={formatCompletedDate}
    />
  );
}