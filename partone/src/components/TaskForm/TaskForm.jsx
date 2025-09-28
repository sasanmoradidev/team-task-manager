import { useState } from 'react';
import './TaskForm.css';

const TaskForm = ({ onAddTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    assignee: '',
    priority: 'medium'
  });

  // 💡 نکته: مدیریت فرم محلی با useState
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      alert('عنوان تسک الزامی است');
      return;
    }

    // 💡 نکته: ارسال action به reducer
    onAddTask(formData);
    
    // ریست فرم
    setFormData({
      title: '',
      description: '',
      assignee: '',
      priority: 'medium'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>➕ افزودن تسک جدید</h3>
      
      <div className="form-row">
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="عنوان تسک *"
          className="form-input"
        />
        
        <input
          type="text"
          name="assignee"
          value={formData.assignee}
          onChange={handleChange}
          placeholder="مسئول (اختیاری)"
          className="form-input"
        />
      </div>

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="توضیحات تسک (اختیاری)"
        className="form-textarea"
        rows="3"
      />

      <div className="form-row">
        <select 
          name="priority" 
          value={formData.priority}
          onChange={handleChange}
          className="form-select"
        >
          <option value="low">⬇️ کم</option>
          <option value="medium">↕️ متوسط</option>
          <option value="high">⬆️ بالا</option>
        </select>

        <button type="submit" className="submit-btn">
          ➕ ایجاد تسک
        </button>
      </div>
    </form>
  );
};

export default TaskForm;