package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Dto.MeStats;
import com.shravan.TrackYourCode.Entity.Status;
import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.ActivityRepository;
import com.shravan.TrackYourCode.Repository.UserRepository;
import com.shravan.TrackYourCode.Service.LeaderboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/me")
public class MeController {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ActivityRepository activityRepository;
    @Autowired
    private LeaderboardService leaderboardService;

    @GetMapping("/stats")
    public MeStats stats(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName())
                .orElseThrow(() -> new IllegalArgumentException("user not found"));

        LocalDateTime startOfToday = LocalDate.now().atStartOfDay();
        var totals = leaderboardService.sortedTotals(startOfToday, null);

        long chars = 0, seconds = 0;
        int rank = 0;
        for (int i = 0; i < totals.size(); i++) {
            if (totals.get(i).getUsername().equals(user.getUsername())) {
                chars = totals.get(i).getChars();
                seconds = totals.get(i).getSeconds();
                rank = i + 1;
                break;
            }
        }

        long solved = activityRepository.countByUserIdAndStatusAndCreatedAtGreaterThanEqual(
                user.getId(), Status.SOLVED, startOfToday);

        return new MeStats(LeaderboardService.displayName(user.getUsername()),
                chars, seconds, solved, rank, totals.size(), streak(user.getId()));
    }

    /** Consecutive days with any activity, counting back from today (or yesterday if nothing yet today). */
    private int streak(Long userId) {
        List<LocalDateTime> stamps = activityRepository.timestampsSince(userId, LocalDate.now().minusDays(365).atStartOfDay());
        Set<LocalDate> days = new HashSet<>();
        for (LocalDateTime t : stamps) days.add(t.toLocalDate());

        LocalDate d = LocalDate.now();
        if (!days.contains(d)) d = d.minusDays(1);
        int n = 0;
        while (days.contains(d)) {
            n++;
            d = d.minusDays(1);
        }
        return n;
    }
}
