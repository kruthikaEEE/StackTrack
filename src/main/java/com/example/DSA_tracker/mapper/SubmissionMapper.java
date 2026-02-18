package com.example.DSA_tracker.mapper;

import com.example.DSA_tracker.dto.SubmissionRequest;
import com.example.DSA_tracker.dto.SubmissionResponse;
import com.example.DSA_tracker.model.Submission;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.factory.Mappers;

@Mapper(componentModel = "spring")
public interface SubmissionMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "submissionDate", ignore = true)
    Submission toEntity(SubmissionRequest request);

    SubmissionResponse toResponse(Submission submission);
}
