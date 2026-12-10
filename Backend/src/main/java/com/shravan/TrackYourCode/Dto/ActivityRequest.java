package com.shravan.TrackYourCode.Dto;

import com.shravan.TrackYourCode.Entity.Platform;
import com.shravan.TrackYourCode.Entity.Status;

public record ActivityRequest(
        Platform platform,
        String language,
        String problem,
        Status status,
        Long charsTyped,
        Integer activeSeconds
) {}
