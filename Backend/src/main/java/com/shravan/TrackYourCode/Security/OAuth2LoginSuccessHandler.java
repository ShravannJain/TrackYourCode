package com.shravan.TrackYourCode.Security;

import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;

@Component
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtCreate jwtCreate;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request,
                                        HttpServletResponse response,
                                        Authentication authentication) throws IOException {

        OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();

        String email = oauthUser.getAttribute("email");

        // Find existing user by email, or create a new one
        User user = userRepository.findByEmail(email)
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setEmail(email);
                    newUser.setUsername(email); // simplest unique value to reuse as username
                    newUser.setPasswordHash(null); // no password, since they logged in via Google
                    return userRepository.save(newUser);
                });

        // Generate the same kind of JWT your normal login already uses
        String jwt = jwtCreate.generateToken(user.getUsername());

        // Send the browser back to React with the token attached
        response.sendRedirect("http://localhost:5173/oauth-callback?token=" + jwt);
    }
}