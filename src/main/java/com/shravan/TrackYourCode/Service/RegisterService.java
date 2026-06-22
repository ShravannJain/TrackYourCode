package com.shravan.TrackYourCode.Service;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service


public class RegisterService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String RegisterUser(User user){

        Optional<User> check_user=userRepository.findByUsername(user.getUsername());
        ;
        if(check_user.isPresent()){
            return "user already exists";
        }
        
        String encoded_password= passwordEncoder.encode(user.getPasswordHash());
        user.setPasswordHash(encoded_password);
        userRepository.save(user);
        return "user registered success";
    }
}
