package com.shravan.TrackYourCode.Service;


import com.shravan.TrackYourCode.Entity.PersonalAccessToken;
import com.shravan.TrackYourCode.Entity.User;
import com.shravan.TrackYourCode.Repository.PatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.Optional;

@Service
public class PatService {
    @Autowired
    private PatRepository patRepository;
    private static final SecureRandom RANDOM = new SecureRandom();

    public String generateToken(User user, String label) {
        byte[] bytes = new byte[32];
        RANDOM.nextBytes(bytes);
        String plaintext = "ctk_" + Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        PersonalAccessToken pat = new PersonalAccessToken();

        pat.setUser(user);
        pat.setLabel(label);
        pat.setTokenHash(hash(plaintext));
        pat.setCreatedAt(LocalDateTime.now());
        patRepository.save(pat);
        return plaintext;
    }

    public Optional<User> resolveUser(String plaintextToken) {
        String tokenHash = hash(plaintextToken);
        return patRepository.findByTokenHash(tokenHash)
                .map(pat -> {
                    pat.setLastUsedAt(LocalDateTime.now());
                    patRepository.save(pat);
                    return pat.getUser();
                });
    }

    private String hash(String input) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hashBytes = digest.digest(input.getBytes());
            return Base64.getEncoder().encodeToString(hashBytes);
        } catch (Exception e) {
            throw new RuntimeException("Hashing failed", e);
        }
    }
}
