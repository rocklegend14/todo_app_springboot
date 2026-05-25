package com.todo.todo_backend.service; //contains business logic for handling todo operations

import com.todo.todo_backend.entity.Todo;
import com.todo.todo_backend.repository.TodoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service // this class is a service component responsible for business logic
public class TodoService {

    private final TodoRepository todoRepository; // reference to the repository layer for data access

    public TodoService(TodoRepository todoRepository) { // constructor injection of the repository
        this.todoRepository = todoRepository;
    }

    public List<Todo> getAllTodos() { // fetch all todos from the database
        return todoRepository.findAll();
    }

    public Todo createTodo(Todo todo) { // save a new todo to the database
        return todoRepository.save(todo);
    }

    public Todo updateTodo(Long id, Todo updatedTodo) { // update an existing todo in the database
        Todo todo = todoRepository.findById(id).orElseThrow(); // fetch the existing todo by id, throw exception if not found

        todo.setTitle(updatedTodo.getTitle());
        todo.setContent(updatedTodo.getContent());
        todo.setDeadlineDate(updatedTodo.getDeadlineDate());
        todo.setDeadlineTime(updatedTodo.getDeadlineTime());
        todo.setCompleted(updatedTodo.isCompleted());

        return todoRepository.save(todo);
    }

    public void deleteTodo(Long id) { //delete a todo based on id
        todoRepository.deleteById(id);
    }
}