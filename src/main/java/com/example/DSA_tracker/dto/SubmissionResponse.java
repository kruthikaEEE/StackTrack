package com.example.DSA_tracker.dto;

import com.example.DSA_tracker.model.Difficulty;
import com.example.DSA_tracker.model.Platform;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionResponse {
    private String id;
    private String userId;
    private String problemTitle;
    private String problemLink;
    private Platform platform;
    private Difficulty difficulty;
    private String notes;
    private String timeComplexity;
    private String spaceComplexity;
    private LocalDateTime createdAt;
}
