package com.campuslostandfound.repository;

import com.campuslostandfound.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findByRecipientIdOrderBySentAtDesc(Long recipientId);

    List<Message> findBySenderIdOrderBySentAtDesc(Long senderId);

    @Query("""
            select m from Message m
            where (m.sender.id = :userId and m.recipient.id = :otherUserId)
               or (m.sender.id = :otherUserId and m.recipient.id = :userId)
            order by m.sentAt asc
            """)
    List<Message> findConversation(Long userId, Long otherUserId);
}
