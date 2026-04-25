import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';
import { Task, TeamMember, TaskContextType } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  const fetchTasks = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    }
  }, []);

  const createTask = useCallback(async (task: Omit<Task, '_id' | 'createdBy' | 'createdAt' | 'updatedAt'>) => {
    try {
      const response = await axios.post(`${API_URL}/tasks`, task);
      setTasks((prev) => [...prev, response.data]);
    } catch (error) {
      throw new Error('Failed to create task');
    }
  }, []);

  const updateTask = useCallback(async (id: string, task: Partial<Task>) => {
    try {
      const response = await axios.put(`${API_URL}/tasks/${id}`, task);
      setTasks((prev) => prev.map((t) => (t._id === id ? response.data : t)));
    } catch (error) {
      throw new Error('Failed to update task');
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      throw new Error('Failed to delete task');
    }
  }, []);

  const fetchTeamMembers = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/team-members`);
      setTeamMembers(response.data);
    } catch (error) {
      console.error('Failed to fetch team members:', error);
    }
  }, []);

  const addTeamMember = useCallback(async (name: string, email: string) => {
    try {
      const response = await axios.post(`${API_URL}/team-members`, {
        name,
        email,
        role: 'Team Member',
      });
      setTeamMembers((prev) => [...prev, response.data]);
    } catch (error) {
      throw new Error('Failed to add team member');
    }
  }, []);

  const removeTeamMember = useCallback(async (id: string) => {
    try {
      await axios.delete(`${API_URL}/team-members/${id}`);
      setTeamMembers((prev) => prev.filter((m) => m._id !== id));
    } catch (error) {
      throw new Error('Failed to remove team member');
    }
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        teamMembers,
        createTask,
        updateTask,
        deleteTask,
        fetchTasks,
        fetchTeamMembers,
        addTeamMember,
        removeTeamMember,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = React.useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};
