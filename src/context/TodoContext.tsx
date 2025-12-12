import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';
import { useAuth } from './AuthContext';

interface TodoContextType {
  tasks: Task[];
  addTask: (title: string, description: string, deadline: Date, priority: 'Low' | 'Medium' | 'High') => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleTaskCompletion: (id: string) => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadTasks();
    } else {
      setTasks([]);
    }
  }, [user]);

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem(`tasks_${user?.uid}`);
      if (storedTasks) {
        const parsedTasks = JSON.parse(storedTasks).map((t: any) => ({
          ...t,
          deadline: new Date(t.deadline),
          createdAt: new Date(t.createdAt),
        }));
        setTasks(parsedTasks);
      }
    } catch (e) {
      console.error("Failed to load tasks", e);
    }
  };

  const saveTasksToStorage = async (newTasks: Task[]) => {
    try {
      await AsyncStorage.setItem(`tasks_${user?.uid}`, JSON.stringify(newTasks));
    } catch (e) {
      console.error("Failed to save tasks", e);
    }
  };

  const addTask = async (title: string, description: string, deadline: Date, priority: 'Low' | 'Medium' | 'High') => {
    if (!user) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      deadline,
      priority,
      isCompleted: false,
      createdAt: new Date(),
      userId: user.uid,
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    await saveTasksToStorage(updatedTasks);
  };

  const deleteTask = async (id: string) => {
    const updatedTasks = tasks.filter((t) => t.id !== id);
    setTasks(updatedTasks);
    await saveTasksToStorage(updatedTasks);
  };

  const toggleTaskCompletion = async (id: string) => {
    const updatedTasks = tasks.map((t) =>
      t.id === id ? { ...t, isCompleted: !t.isCompleted } : t
    );
    setTasks(updatedTasks);
    await saveTasksToStorage(updatedTasks);
  };

  return (
    <TodoContext.Provider value={{ tasks, addTask, deleteTask, toggleTaskCompletion }}>
      {children}
    </TodoContext.Provider>
  );
};

export const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error('useTodo must be used within TodoProvider');
  return context;
};