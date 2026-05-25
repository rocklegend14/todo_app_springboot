package com.todo.todo_backend.controller;

import com.todo.todo_backend.entity.Todo;
import com.todo.todo_backend.service.TodoService;
import org.springframework.web.bind.annotation.*;

import java.util.List; //return multiple todos

@RestController //handles REST API requests
@RequestMapping("api/todos") //base URL for all endpoints in this controller
@CrossOrigin(origins = "http://localhost:5173") //allow requests from React frontend resolve CORS

public class TodoController {

    private final TodoService todoService; //creates reference to service layer

    public TodoController(TodoService todoService) {
        this.todoService = todoService; // Inversion of Contorol - Spring Boot automatically creates objects
    }

    @GetMapping  //handles GET request (fetch all todos)
    public List<Todo> getTodos() {
        return todoService.getAllTodos();
    }

    @PostMapping //handles POST request (create new todo)  
    public Todo createTodo(@RequestBody Todo todo) {   //@RequestBody converts JSON from frontend into java object automatically
        return todoService.createTodo(todo);
    }

    @PutMapping("/{id}") //handles PUT Request (update exisiting todo)
    public Todo updateTodo(@PathVariable Long id, //@PathVariable extracts id from URL
            @RequestBody Todo todo) {
        return todoService.updateTodo(id, todo);
    }

    @DeleteMapping("/{id}") //handles DELETE request (delete exisiting todo)
    public void deleteTodo(@PathVariable Long id) {
        todoService.deleteTodo(id);
    }
}
