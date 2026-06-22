package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/register")
public class RegistrationController {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private  PasswordEncoder passwordEncoder;
    @PostMapping
    public User createuser(@RequestBody User user){
        String curr_pass=user.getPasswordHash();
        user.setPasswordHash(passwordEncoder.encode(curr_pass));

        return userRepository.save(user);
    }
    @GetMapping
    public List<User> getAllUser(){
        return userRepository.findAll();
    }

}
