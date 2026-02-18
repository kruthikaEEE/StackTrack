package com.example.DSA_tracker.repository;

import com.example.DSA_tracker.model.Platform;
import com.example.DSA_tracker.model.Submission;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface SubmissionRepository extends MongoRepository<Submission, String> {
    List<Submission> findByUserId(String userId);
    
    // Check if submission already exists for a user (idempotency)
    boolean existsByUserIdAndProblemLink(String userId, String problemLink);
    
    // Find submissions for a specific date (streak calculation)
    List<Submission> findByUserIdAndSubmissionDate(String userId, LocalDate submissionDate);
    
    long countByUserIdAndDifficulty(String userId, String difficulty);
    long countByUserIdAndPlatform(String userId, Platform platform);
}
