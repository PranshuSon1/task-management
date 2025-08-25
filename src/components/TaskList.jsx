import Api from "../api";


const TaskList = ({tasks,onUpdate , onDelete}) => {
  const handleDelete = async (id) => {
    await Api.delete(`/tasks/${id}`);
    onDelete();
  }
  return (
    <ul className="list-group mt-4">
      {tasks.map((task) => (
        <li key={task._id} className="list-group-item d-flex justify-content-between align-items-center">
         <span> {task.title}</span> 
          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task._id)}>Delete</button>
        </li>
      ))}

    </ul>
  )
}

export default TaskList