import { useState } from "react";
import "./TodoForm.css";

function TodoForm({ onAdd }) {
    const [text, setText] = useState("")

    const handleAdd = () => {
    if (text.trim() === "") return
        onAdd(text)
        setText("")
    }

    return (
        <div className="input_container">
            <input className="input" type="text" placeholder="Enter task" value={text} onChange={(e) => setText(e.target.value)}/>
            <button className="input_btn" onClick={handleAdd}>Add</button>
        </div>
    )
}

export default TodoForm;
