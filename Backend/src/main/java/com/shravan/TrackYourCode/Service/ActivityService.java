package com.shravan.TrackYourCode.Service;

import com.shravan.TrackYourCode.Dto.ActivityEvent;
import com.shravan.TrackYourCode.Dto.ActivityRequest;
import com.shravan.TrackYourCode.Entity.Activity;
import com.shravan.TrackYourCode.Entity.Status;
import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.ActivityRepository;
import com.shravan.TrackYourCode.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ActivityService {

    // ---- basic anti-cheat limits ----
    private static final int MAX_SECONDS_PER_EVENT = 3600;
    private static final long MAX_CHARS_PER_EVENT = 10_000;
    private static final int MAX_CHARS_PER_SECOND = 12;   // ~140 wpm sustained
    private static final long MIN_ALLOWANCE = 40;          // a few chars even with ~0 active time

    @Autowired
    private ActivityRepository activityRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private SimpMessagingTemplate smt;

    @Transactional
    public ActivityEvent record(String username, ActivityRequest r) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("user not found"));
        if (r.platform() == null) {
            throw new IllegalArgumentException("platform is required");
        }

        int secs = (int) Math.max(0, Math.min(r.activeSeconds() == null ? 0 : r.activeSeconds(), MAX_SECONDS_PER_EVENT));
        long chars = Math.max(0, r.charsTyped() == null ? 0 : r.charsTyped());
        long allowed = Math.min(MAX_CHARS_PER_EVENT, Math.max(MIN_ALLOWANCE, (long) secs * MAX_CHARS_PER_SECOND));
        chars = Math.min(chars, allowed);

        Status status = r.status() == null ? Status.CODING : r.status();
        if (chars == 0 && secs == 0 && status == Status.CODING) {
            throw new IllegalArgumentException("empty activity");
        }

        Activity a = new Activity();
        a.setUser(user);
        a.setPlatform(r.platform());
        a.setLanguage(trim(r.language(), 30));
        a.setProblem(trim(r.problem(), 120));
        a.setStatus(status);
        a.setCharsTyped(chars);
        a.setActiveSeconds(secs);
        a.setCreatedAt(LocalDateTime.now());
        a = activityRepository.save(a);

        ActivityEvent event = toEvent(a);
        smt.convertAndSend("/topic/activities", event);
        return event;
    }

    @Transactional(readOnly = true)
    public List<ActivityEvent> recent() {
        return activityRepository.findTop15ByOrderByCreatedAtDesc().stream().map(this::toEvent).toList();
    }

    private ActivityEvent toEvent(Activity a) {
        return new ActivityEvent(a.getId(), LeaderboardService.displayName(a.getUser().getUsername()),
                a.getPlatform(), a.getLanguage(), a.getProblem(), a.getStatus(),
                a.getCharsTyped(), a.getActiveSeconds(), a.getCreatedAt());
    }

    private static String trim(String s, int max) {
        if (s == null) return null;
        s = s.trim();
        return s.length() > max ? s.substring(0, max) : s;
    }
}
