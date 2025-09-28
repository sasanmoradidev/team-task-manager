import { TaskProvider } from './contexts/TaskContext';
import TaskManager from './components/TaskManager/TaskManager';
import './App.css';

function App() {
  return (
    <TaskProvider>
      <div className="App">
        <header className="app-header">
          <h1>✅ مدیریت وظایف تیم</h1>
          <p>پروژه هفته ۱: Advanced Hooks + useReducer</p>
        </header>
        <TaskManager />
      </div>
    </TaskProvider>
  );
}

export default App;