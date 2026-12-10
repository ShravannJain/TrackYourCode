package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Dto.LeaderboardEntry;
import com.shravan.TrackYourCode.Entity.Platform;
import com.shravan.TrackYourCode.Service.LeaderboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/leaderboard")
public class LeaderboardController {

    @Autowired
    private LeaderboardService leaderboardService;

    /** GET /leaderboard?range=daily|weekly|all&platform=LEETCODE|VSCODE|... */
    @GetMapping
    public List<LeaderboardEntry> get(@RequestParam(defaultValue = "daily") String range,
                                      @RequestParam(required = false) Platform platform) {
        return leaderboardService.leaderboard(range, platform);
    }
}
