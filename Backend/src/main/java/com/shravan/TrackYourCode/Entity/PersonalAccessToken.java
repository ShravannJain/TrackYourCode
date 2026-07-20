package com.shravan.TrackYourCode.Entity;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity

@Table(name = "personal_access_token")
@Getter
@Setter

public class PersonalAccessToken {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(unique = true, nullable = false)
    private String tokenHash;

    private String label;

    private LocalDateTime createdAt;

    private LocalDateTime lastUsedAt;
}
