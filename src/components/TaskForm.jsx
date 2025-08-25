import { useState } from "react"
import Api from "../api"

const TaskForm = ({onAdd}) => {
  const [title,setTitle] = useState('')
  const [status,setStatus] = useState('pending')
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await Api.post('/tasks', { title, status });
      setTitle('');
      setStatus('pending');
      onAdd();
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  }

  return (
   <form onSubmit={handleSubmit} className="mb-4">
    <div className="mb-3">
      <input type="text" className="form-control" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
    </div>
    <div className="mb-3">
      <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="pending">Pending</option>
        <option value="in-progress">in-progress</option>
        <option value="completed">Completed</option>
      </select>
    </div>
    <button type="submit" className="btn btn-primary">Add Task</button>
   </form>
  )
}

export default TaskForm