package com.example.DSA_tracker.service;

import com.example.DSA_tracker.dto.SubmissionResponse;
import com.example.DSA_tracker.dto.DashboardResponse;
import com.example.DSA_tracker.mapper.SubmissionMapper;
import com.example.DSA_tracker.model.Difficulty;
import com.example.DSA_tracker.model.Platform;
import com.example.DSA_tracker.model.Submission;
import com.example.DSA_tracker.model.User;
import com.example.DSA_tracker.repository.SubmissionRepository;
import com.example.DSA_tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

        private final SubmissionRepository submissionRepository;
        private final UserRepository userRepository;
        private final SubmissionMapper submissionMapper;

        public DashboardResponse getDashboardStats(String userId) {
                User user = userRepository.findById(userId)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                long totalSubmissions = submissionRepository.count(); // Should be by user? findByUserId size?

                // Fix: count by user
                totalSubmissions = submissionRepository.findByUserId(userId).size();

                Map<Difficulty, Long> diffStats = Arrays.stream(Difficulty.values())
                                .collect(Collectors.toMap(
                                                d -> d,
                                                d -> submissionRepository.countByUserIdAndDifficulty(userId, d.name()) // Enum
                                                                                                                       // stored
                                                                                                                       // as
                                                                                                                       // String?
                                ));
                // Enum is stored as String by default in Mongo if not configured otherwise.
                // But Repository arg was String? Let's check repository definition.

                Map<Platform, Long> platformStats = Arrays.stream(Platform.values())
                                .collect(Collectors.toMap(
                                                p -> p,
                                                p -> submissionRepository.countByUserIdAndPlatform(userId, p)));

                List<Submission> recent = submissionRepository.findAll(
                                Sort.by(Sort.Direction.DESC, "createdAt"));
                // Need to filter by user and limit.
                // Repository doesn't have findTop5ByUserIdOrderByCreatedAtDesc.
                // I should add it or use MongoTemplate.
                // Let's use simple stream limit for now or update repository.
                // Actually, let's update repository in next step for efficiency?
                // Or just filter in memory for MVP if list isn't huge.
                // Better: Update repository to include findTop5ByUserIdOrderByCreatedAtDesc

                List<SubmissionResponse> recentResponses = submissionRepository.findByUserId(userId).stream()
                                .sorted((s1, s2) -> s2.getCreatedAt().compareTo(s1.getCreatedAt()))
                                .limit(5)
                                .map(submissionMapper::toResponse)
                                .collect(Collectors.toList());

                return DashboardResponse.builder()
                                .totalSubmissions(totalSubmissions)
                                .currentStreak(user.getCurrentStreak())
                                .longestStreak(user.getLongestStreak())
                                .submissionsByDifficulty(diffStats)
                                .submissionsByPlatform(platformStats)
                                .recentSubmissions(recentResponses)
                                .build();
        }
}
