import { useState } from "react";

function TodoCard({
  todo,
  handleToggleComplete,
  handleDelete,
  handleEdit,
}) {

  const [isEditing, setIsEditing] =
    useState(false);

  const [editedTodo, setEditedTodo] =
    useState({
      title: todo.title,
      content: todo.content,
      deadlineDate: todo.deadlineDate,
      deadlineTime: todo.deadlineTime,
      completed: todo.completed,
    });

  const handleChange = (e) => {

    setEditedTodo({
      ...editedTodo,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {

    await handleEdit(todo.id, editedTodo);

    setIsEditing(false);
  };

  return (

    <div className="todo-card">

      {isEditing ? (

        <>

          <input
            type="text"
            name="title"
            value={editedTodo.title}
            onChange={handleChange}
          />

          <textarea
            name="content"
            value={editedTodo.content}
            onChange={handleChange}
          />

          <input
            type="date"
            name="deadlineDate"
            value={editedTodo.deadlineDate}
            onChange={handleChange}
          />

          <input
            type="time"
            name="deadlineTime"
            value={editedTodo.deadlineTime}
            onChange={handleChange}
          />

          <button
            className="save-btn"
            onClick={handleSave}
          >
            Save
          </button>

        </>

      ) : (

        <>

          <div className="todo-top">

            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() =>
                handleToggleComplete(todo)
              }
            />

            <div>

              <h3>{todo.title}</h3>

              <p>{todo.content}</p>

              <small>
                {todo.deadlineDate}
                {" | "}
                {todo.deadlineTime}
              </small>

            </div>

          </div>

          <div className="action-buttons">

            <button
              className="edit-btn"
              onClick={() =>
                setIsEditing(true)
              }
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                handleDelete(todo.id)
              }
            >
              Delete
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default TodoCard;