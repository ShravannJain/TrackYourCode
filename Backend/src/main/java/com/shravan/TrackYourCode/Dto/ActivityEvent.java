package com.shravan.TrackYourCode.Dto;

import com.shravan.TrackYourCode.Entity.Platform;
import com.shravan.TrackYourCode.Entity.Status;

import java.time.LocalDateTime;

public record ActivityEvent(
        Long id,
        String user,
        Platform platform,
        String language,
        String problem,
        Status status,
        long charsTyped,
        int activeSeconds,
        LocalDateTime createdAt
) {}
