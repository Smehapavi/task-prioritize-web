package com.example.taskprioritizer.service;

import com.example.taskprioritizer.model.Task;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

@Service
public class TaskService {

    private final List<Task> tasks = new ArrayList<>();
    private final AtomicLong nextId = new AtomicLong(1);

    public Task addTask(Task task) {
        task.setId(nextId.getAndIncrement());
        task.setPriority(calculatePriority(task));
        tasks.add(task);
        return task;
    }

    public List<Task> getAllTasks() {
        return tasks.stream()
                .sorted(Comparator.comparingInt(this::priorityOrder))
                .collect(Collectors.toList());
    }

    public boolean deleteTask(Long id) {
        Optional<Task> existing = tasks.stream().filter(task -> task.getId().equals(id)).findFirst();
        existing.ifPresent(tasks::remove);
        return existing.isPresent();
    }

    private String calculatePriority(Task task) {
        int score = task.getImportance() * 2;

        if (task.getDeadline() != null) {
            long daysUntil = LocalDate.now().until(task.getDeadline(), ChronoUnit.DAYS);
            if (daysUntil <= 2) {
                score += 5;
            }
        }

        score -= task.getEstimatedTime();

        if (score > 8) {
            return "HIGH";
        }
        if (score >= 5) {
            return "MEDIUM";
        }
        return "LOW";
    }

    private int priorityOrder(Task task) {
        String priority = task.getPriority();
        int order;
        switch (priority) {
            case "HIGH":
                order = 0;
                break;
            case "MEDIUM":
                order = 1;
                break;
            default:
                order = 2;
                break;
        }
        return order;
    }
}
