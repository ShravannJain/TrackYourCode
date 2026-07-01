package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.Activity;
import com.shravan.TrackYourCode.Repository.ActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/activity")
public class ActivityController {
    @Autowired
    private ActivityRepository activityRepository ;
    @Autowired
    private SimpMessagingTemplate smt;

    @PostMapping

    public Activity insertActivity(@RequestBody Activity activity){
        Activity savedActivity = activityRepository.save(activity);
        smt.convertAndSend("/topic/activities",savedActivity);
        return  savedActivity;
    }

    @GetMapping
    public List<Activity> GetAllActivity(){
    return activityRepository.findAll();
    }
}
