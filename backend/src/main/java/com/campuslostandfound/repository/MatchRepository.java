package com.campuslostandfound.repository;

import com.campuslostandfound.model.Match;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface MatchRepository extends JpaRepository<Match, Long> {

    Optional<Match> findByLostItemIdAndFoundItemId(Long lostItemId, Long foundItemId);

    List<Match> findByLostItemUserIdOrFoundItemUserIdOrderByCreatedAtDesc(Long lostItemUserId, Long foundItemUserId);

    @Query("""
            select count(m) > 0
            from Match m
            where (m.lostItem.user.id = :userA and m.foundItem.user.id = :userB)
               or (m.lostItem.user.id = :userB and m.foundItem.user.id = :userA)
            """)
    boolean existsMatchBetweenUsers(@Param("userA") Long userA, @Param("userB") Long userB);

    @Query("""
            select distinct
                case
                    when m.lostItem.user.id = :userId then m.foundItem.user.id
                    else m.lostItem.user.id
                end
            from Match m
            where m.lostItem.user.id = :userId or m.foundItem.user.id = :userId
            """)
    List<Long> findMatchedContactIds(@Param("userId") Long userId);

    @Query("""
            select count(m) > 0
            from Match m
            where (m.lostItem.id = :itemId and m.foundItem.user.id = :userId)
               or (m.foundItem.id = :itemId and m.lostItem.user.id = :userId)
            """)
    boolean hasMatchedAccessToItemContact(@Param("itemId") Long itemId, @Param("userId") Long userId);
}
