function TodoForm({
  newTodo,
  handleChange,
  handleAddTodo,
}) {

  return (

    <div className="form-card">

      <input
        type="text"
        name="title"
        placeholder="Title"
        value={newTodo.title}
        onChange={handleChange}
      />

      <textarea
        name="content"
        placeholder="Description"
        value={newTodo.content}
        onChange={handleChange}
      />

      <input
        type="date"
        name="deadlineDate"
        value={newTodo.deadlineDate}
        onChange={handleChange}
      />

      <input
        type="time"
        name="deadlineTime"
        value={newTodo.deadlineTime}
        onChange={handleChange}
      />

      <button onClick={handleAddTodo}>
        Add Task
      </button>

    </div>
  );
}

export default TodoForm;