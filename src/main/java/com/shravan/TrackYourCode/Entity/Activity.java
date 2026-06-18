package com.shravan.TrackYourCode.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name="Activities")
@Getter
@Setter
@NoArgsConstructor
public class Activity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id",nullable = false)
    private  User user;

    @Enumerated(EnumType.STRING)
    private Platform platform;

    private String language;

    private Integer durationMinutes;
    private Integer durationHours;
    @Enumerated(EnumType.STRING)
    private  Status status;

    private LocalDateTime solvedAt;

}
