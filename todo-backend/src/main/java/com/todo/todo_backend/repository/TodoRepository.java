package com.todo.todo_backend.repository; //repository layer responsible for data access and manipulation

import com.todo.todo_backend.entity.Todo; //import the Todo entity class
import org.springframework.data.jpa.repository.JpaRepository; // provides basic CRUD operations for the entity

public interface TodoRepository extends JpaRepository<Todo,Long> {

}