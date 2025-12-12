import React from 'react';
import { AuthProvider } from './src/context/AuthContext';
import { TodoProvider } from './src/context/TodoContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <AuthProvider>
      <TodoProvider>
        <AppNavigator />
      </TodoProvider>
    </AuthProvider>
  );
};

export default App;