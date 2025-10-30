// App.jsx (or index.js, or main.jsx - this is the root component rendered to the DOM)

import React from 'react';
import TodoApp from './TodoApp'; 

function App() {
  return (
    <React.StrictMode>
      <TodoApp />
    </React.StrictMode>
  );
}

export default App;