package com.hrm.portal.controller;

import com.hrm.portal.model.Employee;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    private List<Employee> employees = new ArrayList<>();
    private Long nextId = 1L;

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employees;
    }

    @GetMapping("/job/{jobId}")
    public List<Employee> getEmployeesByJobId(@PathVariable Long jobId) {
        return employees.stream()
                .filter(employee -> jobId.equals(employee.getJobId()))
                .collect(Collectors.toList());
    }

    @PostMapping
    public Employee createEmployee(@RequestBody Employee employee) {
        employee.setId(nextId++);
        employees.add(employee);
        return employee;
    }

    @PostMapping("/job/{jobId}")
    public Employee createEmployeeForJob(@PathVariable Long jobId, @RequestBody Employee employee) {
        employee.setId(nextId++);
        employee.setJobId(jobId);
        employees.add(employee);
        return employee;
    }
}
