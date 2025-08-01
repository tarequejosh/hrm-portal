package com.hrm.portal.controller;

import com.hrm.portal.model.Job;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {
    private List<Job> jobs = new ArrayList<>();
    private Long nextId = 1L;

    @GetMapping
    public List<Job> getAllJobs() {
        return jobs;
    }

    @PostMapping
    public Job createJob(@RequestBody Job job) {
        job.setId(nextId++);
        jobs.add(job);
        return job;
    }
}
