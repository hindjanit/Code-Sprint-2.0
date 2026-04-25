import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import { useToast } from '../hooks/useToast';
import TaskCard from './TaskCard';
import CreateTaskModal from './CreateTaskModal';
import { LogOut, Plus, Moon, Sun, Users } from 'lucide-react';
import { Task } from '../types';

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const { tasks, teamMembers, fetchTasks, fetchTeamMembers, updateTask, deleteTask, createTask } =
    useTask();
  const { showToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [darkMode, setDarkMode] = useState(false);
  const [filterPriority, setFilterPriority] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
  const [filterStatus, setFilterStatus] = useState<'All' | 'Pending' | 'In Progress' | 'Completed'>(
    'All'
  );
  const [sortBy, setSortBy] = useState<'deadline' | 'priority'>('deadline');

  useEffect(() => {
    fetchTasks();
    fetchTeamMembers();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const filteredAndSortedTasks = tasks
    .filter((task) => {
      if (filterPriority !== 'All' && task.priority !== filterPriority) return false;
      if (filterStatus !== 'All' && task.status !== filterStatus) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'deadline') {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }
      const priorityOrder = { High: 3, Medium: 2, Low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

  const handleCreateTask = async (taskData: Omit<Task, '_id' | 'createdBy' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        showToast('Task updated successfully!', 'success');
        setEditingTask(undefined);
      } else {
        await createTask(taskData);
        showToast('Task created successfully!', 'success');
      }
    } catch (error) {
      showToast('Failed to save task', 'error');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(taskId);
        showToast('Task deleted successfully!', 'success');
      } catch (error) {
        showToast('Failed to delete task', 'error');
      }
    }
  };

  const handleStatusChange = async (taskId: string, status: 'Pending' | 'In Progress' | 'Completed') => {
    try {
      await updateTask(taskId, { status });
      showToast('Task status updated!', 'success');
    } catch (error) {
      showToast('Failed to update task status', 'error');
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Header */}
        <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-gray-200 dark:border-slate-700 sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  TaskFlow
                </h1>
              </div>

              {/* Right Section */}
              <div className="flex items-center gap-4">
                {/* User Info */}
                <div className="hidden sm:block">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">{user?.name}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{user?.email}</p>
                </div>

                {/* Team Button */}
                <button
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition"
                  title="Team Members"
                >
                  <Users className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {teamMembers.length}
                  </span>
                </button>

                {/* Dark Mode Toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition"
                  title="Toggle dark mode"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5 text-yellow-500" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-700" />
                  )}
                </button>

                {/* Logout */}
                <button
                  onClick={() => {
                    logout();
                    showToast('Logged out successfully!', 'success');
                  }}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">My Tasks</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {filteredAndSortedTasks.length} task{filteredAndSortedTasks.length !== 1 ? 's' : ''}
              </p>
            </div>

            <button
              onClick={() => {
                setEditingTask(undefined);
                setIsModalOpen(true);
              }}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition shadow-lg"
            >
              <Plus className="w-5 h-5" />
              New Task
            </button>
          </div>

          {/* Filters */}
          <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* Priority Filter */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Priority
                </label>
                <select
                  value={filterPriority}
                  onChange={(e) =>
                    setFilterPriority(e.target.value as 'All' | 'Low' | 'Medium' | 'High')
                  }
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500 transition"
                >
                  <option value="All">All</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              {/* Status Filter */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Status
                </label>
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(
                      e.target.value as 'All' | 'Pending' | 'In Progress' | 'Completed'
                    )
                  }
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500 transition"
                >
                  <option value="All">All</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'deadline' | 'priority')}
                  className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-gray-200 dark:border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500 transition"
                >
                  <option value="deadline">Deadline</option>
                  <option value="priority">Priority</option>
                </select>
              </div>

              {/* Reset */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  &nbsp;
                </label>
                <button
                  onClick={() => {
                    setFilterPriority('All');
                    setFilterStatus('All');
                    setSortBy('deadline');
                  }}
                  className="w-full px-3 py-1.5 bg-gray-100 dark:bg-slate-700 border border-gray-200 dark:border-slate-600 text-gray-700 dark:text-gray-300 rounded text-sm hover:bg-gray-200 dark:hover:bg-slate-600 transition"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Tasks Grid */}
          {filteredAndSortedTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📋</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                No tasks found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {tasks.length === 0
                  ? 'Create your first task to get started!'
                  : 'No tasks match your filters.'}
              </p>
              {tasks.length === 0 && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition"
                >
                  <Plus className="w-5 h-5" />
                  Create Task
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAndSortedTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={(t) => {
                    setEditingTask(t);
                    setIsModalOpen(true);
                  }}
                  onDelete={handleDeleteTask}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </main>

        {/* Modals */}
        <CreateTaskModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingTask(undefined);
          }}
          onSubmit={handleCreateTask}
          teamMembers={teamMembers}
          editingTask={editingTask}
        />
      </div>
    </div>
  );
};

export default Dashboard;
