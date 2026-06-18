package com.shravan.TrackYourCode.Repository;

import com.shravan.TrackYourCode.Entity.Activity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ActivityRepository extends JpaRepository<Activity, Long> {
}
