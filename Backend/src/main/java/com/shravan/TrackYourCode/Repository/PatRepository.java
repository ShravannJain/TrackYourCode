package com.shravan.TrackYourCode.Repository;

import com.shravan.TrackYourCode.Entity.PersonalAccessToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PatRepository extends JpaRepository<PersonalAccessToken, Long> {
    Optional<PersonalAccessToken> findByTokenHash(String tokenHash);
}