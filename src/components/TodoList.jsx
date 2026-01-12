import TodoItem from "./TodoItem.jsx";

function TodoList({ tasks, onDelete, onToggle }) {
    if (tasks.length === 0) {
        return <p>List is empty</p>;
    }

    return (
        <div className="container">
            {tasks.map((task) => (<TodoItem key={task.id} task={task} onDelete={onDelete} onToggle={onToggle}/>))}
        </div>
    );
}

export default TodoList;
