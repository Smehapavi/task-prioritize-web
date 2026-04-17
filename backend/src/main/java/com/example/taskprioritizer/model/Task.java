package com.example.taskprioritizer.model;

import com.fasterxml.jackson.annotation.JsonFormat;

import java.time.LocalDate;

public class Task {

    private Long id;
    private String title;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate deadline;
    private int importance;
    private int estimatedTime;
    private String priority;

    public Task() {
    }

    public Task(Long id, String title, LocalDate deadline, int importance, int estimatedTime, String priority) {
        this.id = id;
        this.title = title;
        this.deadline = deadline;
        this.importance = importance;
        this.estimatedTime = estimatedTime;
        this.priority = priority;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public LocalDate getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDate deadline) {
        this.deadline = deadline;
    }

    public int getImportance() {
        return importance;
    }

    public void setImportance(int importance) {
        this.importance = importance;
    }

    public int getEstimatedTime() {
        return estimatedTime;
    }

    public void setEstimatedTime(int estimatedTime) {
        this.estimatedTime = estimatedTime;
    }

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }
}
