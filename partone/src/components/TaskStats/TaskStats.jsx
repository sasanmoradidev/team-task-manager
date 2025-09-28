import './TaskStats.css';

const TaskStats = ({ stats }) => {
  // 💡 نکته: دریافت data از props (Stateless Component)
  const completionRate = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  return (
    <div className="task-stats">
      <h3>📊 آمار کلی</h3>
      
      <div className="stats-grid">
        <div className="stat-card total">
          <span className="stat-number">{stats.total}</span>
          <span className="stat-label">کل تسک‌ها</span>
        </div>
        
        <div className="stat-card completed">
          <span className="stat-number">{stats.completed}</span>
          <span className="stat-label">انجام شده</span>
        </div>
        
        <div className="stat-card pending">
          <span className="stat-number">{stats.pending}</span>
          <span className="stat-label">در انتظار</span>
        </div>
        
        <div className="stat-card rate">
          <span className="stat-number">{completionRate}%</span>
          <span className="stat-label">نرخ پیشرفت</span>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;