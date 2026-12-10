package com.shravan.TrackYourCode.Dto;

import com.shravan.TrackYourCode.Entity.Platform;

import java.util.List;

public record LeaderboardEntry(
        int rank,
        String user,
        long chars,
        long seconds,
        List<Platform> platforms
) {}
