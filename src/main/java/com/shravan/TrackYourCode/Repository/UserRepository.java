package com.shravan.TrackYourCode.Repository;

import com.shravan.TrackYourCode.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User,Long> {
}
