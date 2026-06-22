package com.shravan.TrackYourCode.Controller;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import com.shravan.TrackYourCode.Security.JwtCreate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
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
    private  PasswordEncoder passwordEncoder;

    @Autowired
    private JwtCreate jwtCreate;

 @PostMapping
    public String login(@RequestBody User user){

      Optional<User> dbuser= userRepository.findByUsername(user.getUsername());
      if(dbuser.isEmpty()){
          return "user not found";
      }
      User store_user=dbuser.get();
      if(passwordEncoder.matches(user.getPasswordHash(),store_user.getPasswordHash())){
          return jwtCreate.generateToken(store_user.getUsername());
      }


 return "Error in password";
 }
}
