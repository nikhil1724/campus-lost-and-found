package com.campuslostandfound.repository;

import com.campuslostandfound.model.Flag;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FlagRepository extends JpaRepository<Flag, Long> {
    List<Flag> findAllByOrderByCreatedAtDesc();
    List<Flag> findByReviewedOrderByCreatedAtDesc(boolean reviewed);
    boolean existsByItemIdAndReportedById(Long itemId, Long reportedById);
}
