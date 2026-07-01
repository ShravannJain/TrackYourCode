package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import com.shravan.TrackYourCode.Security.JwtCreate;
import com.shravan.TrackYourCode.Service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.Optional;

@RestController

@RequestMapping("/login")
public class LoginController {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private AuthService authService;

 @PostMapping
    public String login(@RequestBody User user){
    return authService.validateUser(user);
 }
}
