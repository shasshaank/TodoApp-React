
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { TodoProvider } from './context/TodoContext';
import AppNavigator from './navigation/AppNavigator';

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