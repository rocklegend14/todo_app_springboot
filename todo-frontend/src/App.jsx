import { useEffect, useState } from "react";

import "./App.css";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/todoService";

function App() {

  const [todos, setTodos] = useState([]);

  const [newTodo, setNewTodo] = useState({
    title: "",
    content: "",
    deadlineDate: "",
    deadlineTime: "",
    completed: false,
  });

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {

    const response = await getTodos();

    setTodos(response.data);
  };

  const handleChange = (e) => {

    setNewTodo({
      ...newTodo,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddTodo = async () => {

    if (!newTodo.title.trim()) {
      alert("Title is required");
      return;
    }

    await createTodo(newTodo);

    setNewTodo({
      title: "",
      content: "",
      deadlineDate: "",
      deadlineTime: "",
      completed: false,
    });

    fetchTodos();
  };

  const handleDelete = async (id) => {

    await deleteTodo(id);

    fetchTodos();
  };

  const handleToggleComplete = async (todo) => {

    const updatedTodo = {
      ...todo,
      completed: !todo.completed,
    };

    await updateTodo(todo.id, updatedTodo);

    fetchTodos();
  };

  const handleEdit = async (id, updatedTodo) => {

    await updateTodo(id, updatedTodo);

    fetchTodos();
  };

  const inProgressTodos =
    todos.filter((todo) => !todo.completed);

  const completedTodos =
    todos.filter((todo) => todo.completed);

  return (

    <div className="container">

      <h1>Mocha Todo</h1>

      <TodoForm
        newTodo={newTodo}
        handleChange={handleChange}
        handleAddTodo={handleAddTodo}
      />

      <h2>In Progress</h2>

      <TodoList
        todos={inProgressTodos}
        handleToggleComplete={
          handleToggleComplete
        }
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />

      <h2>Completed</h2>

      <TodoList
        todos={completedTodos}
        handleToggleComplete={
          handleToggleComplete
        }
        handleDelete={handleDelete}
        handleEdit={handleEdit}
      />

    </div>
  );
}

export default App;