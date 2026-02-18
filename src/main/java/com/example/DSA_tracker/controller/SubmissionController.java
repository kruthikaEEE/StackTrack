package com.example.DSA_tracker.controller;

import com.example.DSA_tracker.dto.SubmissionRequest;
import com.example.DSA_tracker.dto.SubmissionResponse;
import com.example.DSA_tracker.model.User;
import com.example.DSA_tracker.repository.UserRepository;
import com.example.DSA_tracker.service.SubmissionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/submissions")
@RequiredArgsConstructor
public class SubmissionController {

    private final SubmissionService submissionService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<SubmissionResponse> addSubmission(
            @Valid @RequestBody SubmissionRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(submissionService.addSubmission(request, user.getId()));
    }

    @GetMapping
    public ResponseEntity<List<SubmissionResponse>> getUserSubmissions(
            @AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ResponseEntity.ok(submissionService.getUserSubmissions(user.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubmission(
            @PathVariable String id,
            @AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        submissionService.deleteSubmission(id, user.getId());
        return ResponseEntity.noContent().build();
    }
}
