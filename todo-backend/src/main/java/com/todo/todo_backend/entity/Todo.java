package com.todo.todo_backend.entity;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity //mapped to a database table
@Getter //automatically creates getter methods
@Setter //automatically creates setter methods.
@NoArgsConstructor //creates empty contsructor
@AllArgsConstructor //creates constructor with all fields as parameters useful for creating objects

public class Todo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) //automatically generates id
    private Long id;
    private String title;
    private String content;
    private LocalDate deadlineDate;
    private LocalTime deadlineTime;
    private boolean completed;
    
}
