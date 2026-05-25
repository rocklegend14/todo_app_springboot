import TodoCard from "./TodoCard";

function TodoList({
  todos,
  handleToggleComplete,
  handleDelete,
  handleEdit,
}) {

  return (

    <div>

      {todos.map((todo) => (

        <TodoCard
          key={todo.id}
          todo={todo}
          handleToggleComplete={
            handleToggleComplete
          }
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />

      ))}

    </div>
  );
}

export default TodoList;