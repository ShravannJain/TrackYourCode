package com.shravan.TrackYourCode.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name="users")
@Getter
@Setter
@NoArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique=true,nullable=false)
    private String username;
    @Column(unique=true,nullable=false)
    private String email;
    @Column(nullable = false)
    private String passwordHash;
    private LocalDateTime createdAt;


}
