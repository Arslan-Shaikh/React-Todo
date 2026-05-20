import { useState } from "react";
import "./Todos.css";

let Todos = () => {
  let [inp, setInp] = useState("");
  let [todos, setTodos] = useState([]);
  let [editIndex, setEditIndex] = useState(null);

  // Add Todo
  let addTodos = () => {
    if (inp.trim() === "") return;

    if (editIndex !== null) {
      // Update existing todo
      let updatedTodos = [...todos];
      updatedTodos[editIndex] = inp;

      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // Add new todo
      setTodos([...todos, inp]);
    }

    setInp("");
  };

  let DeleteTodo = (i) => {
    let newTodos = [...todos];
    newTodos.splice(i, 1);

    setTodos(newTodos);
  };

  let EditTodo = (i) => {
    setInp(todos[i]);
    setEditIndex(i);
  };

  return (
    <div className="todo-container">
      <input
        type="text"
        value={inp}
        className="todo-input"
        onChange={(e) => setInp(e.target.value)}
      />

      <button className="add-btn" onClick={addTodos}>
        {editIndex !== null ? "Update Todo" : "Add Todo"}
      </button>

      <h2>User Input : {inp}</h2>

      {todos.map((v, i) => {
        return (
          <div className="todo-item" key={i}>
            <span className="todo-text">{v}</span>

            <div>
              <button
                className="edit-btn"
                onClick={() => EditTodo(i)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => DeleteTodo(i)}
              >
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Todos;