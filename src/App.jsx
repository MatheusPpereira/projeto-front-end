import { useState } from "react";
import "./App.css";
import Task from "./components/Task";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Estudar React", done: false },
    { id: 2, text: "Fazer o projeto de Front-End", done: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask.trim(), done: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <h1>Minha Lista de Tarefas 📝</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={addTask}>Adicionar</button>
      </div>

      <div className="todo-list">
        {tasks.length === 0 ? (
          <p className="empty">Nenhuma tarefa adicionada ainda 😴</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`todo-item ${task.done ? "done" : ""}`}
              onClick={() => toggleTask(task.id)}
            >
              <Task text={task.text} done={task.done} />
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(task.id);
                }}
              >
                ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
