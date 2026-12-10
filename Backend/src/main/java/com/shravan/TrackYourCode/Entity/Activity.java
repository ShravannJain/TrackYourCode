package com.shravan.TrackYourCode.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "activity_events")
@Getter
@Setter
@NoArgsConstructor
public class Activity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Platform platform;

    private String language;
    private String problem;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status;

    /** characters typed by hand (pastes excluded by the trackers) */
    private long charsTyped;

    /** seconds of active typing */
    private int activeSeconds;

    @Column(nullable = false)
    private LocalDateTime createdAt;
}
