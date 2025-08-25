import { useEffect, useState } from "react"
import API from "../api"
import TaskForm from "../components/TaskForm"
import TaskList from "../components/TaskList"

const Tasks = () => {
  const [tasks,setTasks] = useState([])
  const fetchTasks = async () => {
    try {
      const response = await API.get('/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    }
  }
  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className='container mt-5'>
      <h2>My Tasks</h2>
      <TaskForm fetchTasks={fetchTasks}/>
      <TaskList tasks={tasks} fetchTasks={fetchTasks}/>
    </div>
  )
}

export default Tasks