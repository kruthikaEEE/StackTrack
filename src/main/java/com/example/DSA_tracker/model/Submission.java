package com.example.DSA_tracker.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "submissions")
public class Submission {
    @Id
    private String id;

    private String userId;

    private String problemTitle;
    private String problemLink;
    
    private Platform platform;
    private Difficulty difficulty;
    
    // Notes or approach description
    private String notes;
    
    // Time taken in minutes, space complexity, time complexity could be added here
    private String timeComplexity;
    private String spaceComplexity;

    @CreatedDate
    private LocalDateTime createdAt;
    
    private LocalDate submissionDate; // For easier querying by date
}
