package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Dto.ActivityEvent;
import com.shravan.TrackYourCode.Dto.ActivityRequest;
import com.shravan.TrackYourCode.Service.ActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/activity")
public class ActivityController {

    @Autowired
    private ActivityService activityService;

    /** Auth required (JWT or ctk_ token). The user always comes from the token, never the body. */
    @PostMapping
    public ActivityEvent insertActivity(@RequestBody ActivityRequest request, Authentication authentication) {
        return activityService.record(authentication.getName(), request);
    }

    /** Public feed for the dashboard. */
    @GetMapping("/recent")
    public List<ActivityEvent> recent() {
        return activityService.recent();
    }
}
