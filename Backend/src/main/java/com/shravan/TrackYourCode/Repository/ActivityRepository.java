package com.shravan.TrackYourCode.Repository;

import com.shravan.TrackYourCode.Entity.Activity;
import com.shravan.TrackYourCode.Entity.Platform;
import com.shravan.TrackYourCode.Entity.Status;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {

    interface Totals {
        String getUsername();
        Long getChars();
        Long getSeconds();
    }

    interface PlatformRow {
        String getUsername();
        Platform getPlatform();
    }

    @Query("select a.user.username as username, coalesce(sum(a.charsTyped),0) as chars, coalesce(sum(a.activeSeconds),0) as seconds " +
            "from Activity a where a.createdAt >= :since group by a.user.username")
    List<Totals> totalsSince(@Param("since") LocalDateTime since);

    @Query("select a.user.username as username, coalesce(sum(a.charsTyped),0) as chars, coalesce(sum(a.activeSeconds),0) as seconds " +
            "from Activity a where a.createdAt >= :since and a.platform = :platform group by a.user.username")
    List<Totals> totalsSinceForPlatform(@Param("since") LocalDateTime since, @Param("platform") Platform platform);

    @Query("select distinct a.user.username as username, a.platform as platform from Activity a where a.createdAt >= :since")
    List<PlatformRow> platformsSince(@Param("since") LocalDateTime since);

    @EntityGraph(attributePaths = "user")
    List<Activity> findTop15ByOrderByCreatedAtDesc();

    long countByUserIdAndStatusAndCreatedAtGreaterThanEqual(Long userId, Status status, LocalDateTime since);

    @Query("select a.createdAt from Activity a where a.user.id = :uid and a.createdAt >= :since")
    List<LocalDateTime> timestampsSince(@Param("uid") Long uid, @Param("since") LocalDateTime since);
}
