package com.example.DSA_tracker.dto;

import com.example.DSA_tracker.model.Difficulty;
import com.example.DSA_tracker.model.Platform;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponse {
    private long totalSubmissions;
    private int currentStreak;
    private int longestStreak;
    private Map<Difficulty, Long> submissionsByDifficulty;
    private Map<Platform, Long> submissionsByPlatform;
    private List<SubmissionResponse> recentSubmissions;
}
