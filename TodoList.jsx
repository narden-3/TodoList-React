import React, { useState } from 'react'
import Task from './Task';
import './TodoList.css'

const TodoList = () => {
    const [tasks, setTasks] = useState([]);
    const [newTodo, setNewTodo] = useState({ title: '', description: '' });
    const inputChange = (e) => {
    const { name, value } = e.target;
    setNewTodo((prevState) => ({...prevState,[name]: value
    }));
  };

    const formSubmit = (e) => {
    e.preventDefault();
    if (newTodo.title.trim() && newTodo.description.trim()) {
      const newTask = {
        id: Date.now(),
        title: newTodo.title,
        description: newTodo.description,
        completed: false
      };
      setTasks((prevTodos) => [...prevTodos, newTask]);
      setNewTodo({ title: '', description: '' });
    }
  };
  const complete = (id) => {
    setTasks((prevTodos) =>
      prevTodos.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };


  return (
    <div className="App">
      <h1>To-Do List</h1>

      <form onSubmit={formSubmit}>
        <input
          type="text"
          name="title"
          value={newTodo.title}
          placeholder="Title"
          onChange={inputChange}
          required
        />
        <input
          type="text"
          name="description"
          value={newTodo.description}
          placeholder="Description"
          onChange={inputChange}
          required
        />
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>
              {task.completed ? 'Done' : 'Not Finishing'}
            </p>
            <button onClick={() => complete(task.id)}>
              Complete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList