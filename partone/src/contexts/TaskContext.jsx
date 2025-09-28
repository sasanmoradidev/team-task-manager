import { createContext, useContext, useReducer, useEffect } from 'react';

// initialState
const initialState = {
  tasks: [],
  filter: 'all', // all, completed, pending
  searchQuery: '',
  loading: false,
  error: null
};

// Action Types
const TASK_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  SET_FILTER: 'SET_FILTER',
  SET_SEARCH: 'SET_SEARCH',
  LOAD_TASKS: 'LOAD_TASKS'
};

// Reducer
const taskReducer = (state, action) => {
  switch (action.type) {
    case TASK_ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload };
    
    case TASK_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false };
    
    case TASK_ACTIONS.LOAD_TASKS:
      return { ...state, tasks: action.payload, loading: false };
    
    case TASK_ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
        loading: false
      };
    
    case TASK_ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        ),
        loading: false
      };
    
    case TASK_ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        loading: false
      };
    
    case TASK_ACTIONS.TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: !task.completed }
            : task
        )
      };
    
    case TASK_ACTIONS.SET_FILTER:
      return { ...state, filter: action.payload };
    
    case TASK_ACTIONS.SET_SEARCH:
      return { ...state, searchQuery: action.payload };
    
    default:
      return state;
  }
};

// ایجاد Context
const TaskContext = createContext();

// Provider Component
export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Actions
  const addTask = (taskData) => {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    
    const newTask = {
      id: Date.now(),
      ...taskData,
      createdAt: new Date().toLocaleDateString('fa-IR'),
      completed: false
    };
    
    dispatch({ type: TASK_ACTIONS.ADD_TASK, payload: newTask });
  };

  const updateTask = (taskId, updates) => {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    const updatedTask = { ...updates, id: taskId };
    dispatch({ type: TASK_ACTIONS.UPDATE_TASK, payload: updatedTask });
  };

  const deleteTask = (taskId) => {
    dispatch({ type: TASK_ACTIONS.SET_LOADING, payload: true });
    dispatch({ type: TASK_ACTIONS.DELETE_TASK, payload: taskId });
  };

  const toggleTask = (taskId) => {
    dispatch({ type: TASK_ACTIONS.TOGGLE_TASK, payload: taskId });
  };

  const setFilter = (filter) => {
    dispatch({ type: TASK_ACTIONS.SET_FILTER, payload: filter });
  };

  const setSearchQuery = (query) => {
    dispatch({ type: TASK_ACTIONS.SET_SEARCH, payload: query });
  };

  // محاسبات derived state
  const filteredTasks = state.tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                         task.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    
    const matchesFilter = state.filter === 'all' ? true :
                         state.filter === 'completed' ? task.completed :
                         !task.completed;
    
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: state.tasks.length,
    completed: state.tasks.filter(task => task.completed).length,
    pending: state.tasks.filter(task => !task.completed).length
  };

  const value = {
    ...state,
    filteredTasks,
    stats,
    actions: {
      addTask,
      updateTask,
      deleteTask,
      toggleTask,
      setFilter,
      setSearchQuery
    }
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

// Custom Hook برای استفاده از Context
export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};