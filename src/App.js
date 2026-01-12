import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      done: false,
    }

    setTasks([...tasks, newTask])}

  const deleteTask = (id) => {setTasks(tasks.filter((task) => task.id !== id))}

  const toggleDone = (id) => {
    setTasks(
      tasks.map(task => {
        if (task.id === id) {
          return {...task, done: !task.done};
        }
        return task;
      })
    )
  }


  return (
    <div className="main_container">
      <h1>Todo List</h1>

      <TodoForm onAdd={addTask} />
      <TodoList tasks={tasks} onDelete={deleteTask} onToggle={toggleDone}/>
    </div>
  )
}

export default App;

