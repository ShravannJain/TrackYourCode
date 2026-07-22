package com.shravan.TrackYourCode.Controller;


import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import com.shravan.TrackYourCode.Service.PatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/tokens")
public class PatController {

    @Autowired
    private PatService patService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public Map<String,String> generateToken(@RequestBody Map<String,String> body, Authentication authentication){
        String username = authentication.getName();
        User user = userRepository.findByUsername(username).orElseThrow(()-> new RuntimeException("user not found"));

        String label = body.getOrDefault("label", "Extension token");
        String token = patService.generateToken(user,label);
        return Map.of("token",token);
    }


}
