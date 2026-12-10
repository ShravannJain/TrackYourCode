package com.shravan.TrackYourCode.Dto;

public record MeStats(
        String user,
        long charsToday,
        long secondsToday,
        long solvedToday,
        int rankToday,
        int totalUsersToday,
        int streakDays
) {}
