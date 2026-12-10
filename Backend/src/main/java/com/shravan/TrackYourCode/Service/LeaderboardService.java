package com.shravan.TrackYourCode.Service;

import com.shravan.TrackYourCode.Dto.LeaderboardEntry;
import com.shravan.TrackYourCode.Entity.Platform;
import com.shravan.TrackYourCode.Repository.ActivityRepository;
import com.shravan.TrackYourCode.Repository.ActivityRepository.Totals;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class LeaderboardService {

    @Autowired
    private ActivityRepository activityRepository;

    /** Google users have their email as username - never expose it publicly. */
    public static String displayName(String username) {
        if (username == null) return "unknown";
        int at = username.indexOf('@');
        return at > 0 ? username.substring(0, at) : username;
    }

    public static LocalDateTime since(String range) {
        String r = range == null ? "daily" : range.toLowerCase();
        return switch (r) {
            case "weekly" -> LocalDate.now().minusDays(6).atStartOfDay();
            case "all" -> LocalDateTime.of(2000, 1, 1, 0, 0);
            default -> LocalDate.now().atStartOfDay();
        };
    }

    /** Raw totals sorted best-first (most chars, then most time). Keyed by real username. */
    public List<Totals> sortedTotals(LocalDateTime since, Platform platform) {
        List<Totals> totals = new ArrayList<>(platform == null
                ? activityRepository.totalsSince(since)
                : activityRepository.totalsSinceForPlatform(since, platform));
        totals.sort((a, b) -> {
            int c = Long.compare(b.getChars(), a.getChars());
            return c != 0 ? c : Long.compare(b.getSeconds(), a.getSeconds());
        });
        return totals;
    }

    public List<LeaderboardEntry> leaderboard(String range, Platform platform) {
        LocalDateTime since = since(range);
        List<Totals> totals = sortedTotals(since, platform);

        Map<String, Set<Platform>> platforms = new HashMap<>();
        for (var row : activityRepository.platformsSince(since)) {
            platforms.computeIfAbsent(row.getUsername(), k -> new TreeSet<>()).add(row.getPlatform());
        }

        List<LeaderboardEntry> out = new ArrayList<>();
        int rank = 1;
        for (Totals t : totals) {
            if (rank > 50) break;
            List<Platform> ps = new ArrayList<>(platforms.getOrDefault(t.getUsername(), Set.of()));
            out.add(new LeaderboardEntry(rank++, displayName(t.getUsername()), t.getChars(), t.getSeconds(), ps));
        }
        return out;
    }
}
