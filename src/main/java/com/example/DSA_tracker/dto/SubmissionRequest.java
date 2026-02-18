package com.example.DSA_tracker.dto;

import com.example.DSA_tracker.model.Difficulty;
import com.example.DSA_tracker.model.Platform;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionRequest {
    @NotBlank(message = "Problem title is required")
    private String problemTitle;

    @NotBlank(message = "Problem link is required")
    private String problemLink;

    @NotNull(message = "Platform is required")
    private Platform platform;

    @NotNull(message = "Difficulty is required")
    private Difficulty difficulty;

    private String notes;
    private String timeComplexity;
    private String spaceComplexity;
}
