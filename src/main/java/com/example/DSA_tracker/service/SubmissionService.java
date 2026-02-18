package com.example.DSA_tracker.service;

import com.example.DSA_tracker.dto.SubmissionRequest;
import com.example.DSA_tracker.dto.SubmissionResponse;
import com.example.DSA_tracker.mapper.SubmissionMapper;
import com.example.DSA_tracker.model.Submission;
import com.example.DSA_tracker.model.User;
import com.example.DSA_tracker.repository.SubmissionRepository;
import com.example.DSA_tracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final SubmissionMapper submissionMapper;

    @Transactional
    public SubmissionResponse addSubmission(SubmissionRequest request, String userId) {
        // Prevent duplicate submissions for same problem & platform if needed (business logic choice)
         if (submissionRepository.existsByUserIdAndProblemLink(userId, request.getProblemLink())) {
             // For now, allow duplicates or throw error? Let's allow but maybe warn in frontend.
             // Or strict Mode: throw new RuntimeException("Submission already exists for this problem link");
         }

        Submission submission = submissionMapper.toEntity(request);
        submission.setUserId(userId);
        submission.setCreatedAt(LocalDateTime.now());
        submission.setSubmissionDate(LocalDate.now());

        Submission savedSubmission = submissionRepository.save(submission);
        updateUserStreak(userId);

        return submissionMapper.toResponse(savedSubmission);
    }

    public List<SubmissionResponse> getUserSubmissions(String userId) {
        return submissionRepository.findByUserId(userId).stream()
                .map(submissionMapper::toResponse)
                .collect(Collectors.toList());
    }

    public void deleteSubmission(String submissionId, String userId) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        if (!submission.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized to delete this submission");
        }

        submissionRepository.delete(submission);
        // Note: Streak recalculation on delete is complex, skipping for MVP
    }

    private void updateUserStreak(String userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate today = LocalDate.now();
        LocalDate lastSubDate = user.getLastSubmissionDate();

        if (lastSubDate == null) {
            user.setCurrentStreak(1);
            user.setLongestStreak(Math.max(user.getLongestStreak(), 1));
            user.setLastSubmissionDate(today);
        } else if (today.isEqual(lastSubDate)) {
            // Already submitted today, streak doesn't change
        } else if (today.isEqual(lastSubDate.plusDays(1))) {
            // Consecutive day
            user.setCurrentStreak(user.getCurrentStreak() + 1);
            user.setLongestStreak(Math.max(user.getLongestStreak(), user.getCurrentStreak()));
            user.setLastSubmissionDate(today);
        } else {
            // Streak broken
            user.setCurrentStreak(1);
            user.setLastSubmissionDate(today);
        }

        userRepository.save(user);
    }
}
