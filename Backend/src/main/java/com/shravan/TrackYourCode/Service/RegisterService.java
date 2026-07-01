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

        if(user.getUsername()==null || user.getUsername().trim().isEmpty()){
            throw new IllegalArgumentException("Username is required");
        }
        if(user.getEmail()==null || user.getEmail().trim().isEmpty()){
            throw new IllegalArgumentException("Email is required");
        }
        Optional<User> dbuser= userRepository.findByUsername(user.getUsername());
        if(dbuser.isPresent()){
            throw new IllegalArgumentException("user already exists");
        }
        Optional<User> email_check = userRepository.findByEmail(user.getEmail());
        if(email_check.isPresent()){
            throw new IllegalArgumentException("email is taken");
        }

        if(user.getPasswordHash()==null || user.getPasswordHash().trim().isEmpty()){
            throw new IllegalArgumentException("Password is required");
        }
        if(user.getPasswordHash().length()<8){
            throw new IllegalArgumentException("password length must be above 8");
        }
        String encoded_pass = passwordEncoder.encode(user.getPasswordHash());
        user.setPasswordHash(encoded_pass);
        userRepository.save(user);
        return "user registered success";
    }
}
