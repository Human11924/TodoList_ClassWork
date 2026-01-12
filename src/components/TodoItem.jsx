import "./TodoItem.css";

function TodoItem({ task, onDelete, onToggle }) {
    
    return (
        <div className="task_item">
            <span className={`task ${task.done ? 'completed' : ''}`} onClick={() => onToggle(task.id)}>{task.text}</span>
            <button className="delete_btn" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
    )
}

export default TodoItem;




