package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import com.shravan.TrackYourCode.Service.RegisterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/register")
public class RegistrationController {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RegisterService registerService;


    @PostMapping
    public ResponseEntity<String> createUser(@RequestBody User user){

        registerService.RegisterUser(user);
        return ResponseEntity.ok("user register success");
    }
    @GetMapping
    public List<User> getAllUser(){
        return userRepository.findAll();
    }

}
