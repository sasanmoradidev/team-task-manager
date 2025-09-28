import { useTask } from '../../contexts/TaskContext';
import './TaskManager.css';

const TaskManager = () => {
  const { state, filteredTasks, stats, actions } = useTask();

  return (
    <div className="task-manager">
      <h1>✅ تست مدیریت تسک‌ها</h1>
      
      {/* نمایش state فعلی برای دیباگ */}
      <div className="debug-info">
        <h3>📊 اطلاعات State:</h3>
        <pre>{JSON.stringify(state, null, 2)}</pre>
        
        <h3>📈 آمار:</h3>
        <pre>{JSON.stringify(stats, null, 2)}</pre>
      </div>

      {/* فرم ساده تست */}
      <div className="test-form">
        <h3>➕ تست افزودن تسک:</h3>
        <button 
          onClick={() => actions.addTask({
            title: 'تسک تست ' + Date.now(),
            description: 'این یک تسک تست است',
            assignee: 'تست',
            priority: 'medium'
          })}
          className="test-btn"
        >
          افزودن تسک تست
        </button>
      </div>

      {/* نمایش تسک‌ها */}
      <div className="tasks-list">
        <h3>📝 تسک‌ها ({filteredTasks.length}):</h3>
        {filteredTasks.map(task => (
          <div key={task.id} className="task-item">
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <span>وضعیت: {task.completed ? '✅ انجام شده' : '⏳ در انتظار'}</span>
            <button onClick={() => actions.toggleTask(task.id)}>
              تغییر وضعیت
            </button>
            <button onClick={() => actions.deleteTask(task.id)}>
              حذف
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManager;