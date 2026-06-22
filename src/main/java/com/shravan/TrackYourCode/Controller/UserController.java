package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserRepository userRepository;
    @PostMapping
    public User createuser(@RequestBody User user){
        return userRepository.save(user);
    }
    @GetMapping
    public List<User> getAllUser(){
        return userRepository.findAll();
    }

}
