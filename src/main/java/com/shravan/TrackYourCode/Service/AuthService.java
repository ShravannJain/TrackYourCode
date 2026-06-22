package com.shravan.TrackYourCode.Service;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import com.shravan.TrackYourCode.Security.JwtCreate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


import java.util.Optional;

@Service
public class AuthService {
    @Autowired
    private  PasswordEncoder passwordEncoder;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtCreate jwtCreate;


    public String validateUser(User user){
        Optional<User> dbUser= userRepository.findByUsername(user.getUsername());

        if(dbUser.isEmpty()){
            return "no user found";
        }
        User store_detail= dbUser.get();
        if(passwordEncoder.matches(user.getPasswordHash(),store_detail.getPasswordHash()))
        {
            return jwtCreate.generateToken(store_detail.getUsername());
        }

    return "invalid password";
    }
}
