package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.Activity;
import com.shravan.TrackYourCode.Repository.ActivityRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/activity")
public class ActivityController {
    @Autowired
    private ActivityRepository activityRepository ;

    @PostMapping
    public Activity insertActivity(@RequestBody Activity activity){
        return activityRepository.save(activity);
    }
}
