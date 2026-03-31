package com.campuslostandfound.service;

import com.campuslostandfound.dto.MessageRequest;
import com.campuslostandfound.dto.MessageResponse;
import com.campuslostandfound.model.Message;
import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.MatchRepository;
import com.campuslostandfound.repository.MessageRepository;
import com.campuslostandfound.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class MessageService {

    private static final String MATCH_REQUIRED_MESSAGE = "Messaging is allowed only between users with a suggested match";

    private final MessageRepository messageRepository;
    private final MatchRepository matchRepository;
    private final UserRepository userRepository;

    @Autowired
    public MessageService(MessageRepository messageRepository,
                          MatchRepository matchRepository,
                          UserRepository userRepository) {
        this.messageRepository = messageRepository;
        this.matchRepository = matchRepository;
        this.userRepository = userRepository;
    }

    public Optional<User> findUserByIdentifier(String identifier) {
        if (identifier == null || identifier.isBlank()) {
            return Optional.empty();
        }

        if (identifier.contains("@")) {
            Optional<User> byEmail = userRepository.findByEmail(identifier);
            if (byEmail.isPresent()) {
                return byEmail;
            }
            return userRepository.findByRollNo(identifier);
        }

        Optional<User> byRollNo = userRepository.findByRollNo(identifier);
        if (byRollNo.isPresent()) {
            return byRollNo;
        }
        return userRepository.findByEmail(identifier);
    }

    public MessageResponse sendMessage(User currentUser, MessageRequest request) {
        if (request.getRecipientId().equals(currentUser.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You cannot message yourself");
        }

        User recipient = userRepository.findById(request.getRecipientId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Recipient not found"));

        ensureUsersAreMatched(currentUser.getId(), recipient.getId());

        Message message = new Message();
        message.setSender(currentUser);
        message.setRecipient(recipient);
        message.setContent(request.getContent().trim());
        message.setSentAt(LocalDateTime.now());

        Message saved = messageRepository.save(message);
        return toResponse(saved);
    }

    public List<MessageResponse> getConversation(User currentUser, Long otherUserId) {
        ensureUsersAreMatched(currentUser.getId(), otherUserId);
        return messageRepository.findConversation(currentUser.getId(), otherUserId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<MessageResponse> getInbox(User currentUser) {
        return messageRepository.findByRecipientIdOrderBySentAtDesc(currentUser.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public List<Map<String, Object>> searchContacts(User currentUser, String query) {
        String normalized = query == null ? "" : query.trim().toLowerCase();
        List<Long> matchedContactIds = matchRepository.findMatchedContactIds(currentUser.getId());

        if (matchedContactIds.isEmpty()) {
            return List.of();
        }

        return userRepository.findByIdNotAndVerifiedTrue(currentUser.getId())
                .stream()
                .filter(user -> matchedContactIds.contains(user.getId()))
                .filter(user -> normalized.isBlank() || matches(user, normalized))
                .sorted((a, b) -> displayName(a).compareToIgnoreCase(displayName(b)))
                .map(user -> {
                    Map<String, Object> contact = new LinkedHashMap<>();
                    contact.put("id", user.getId());
                    contact.put("name", displayName(user));
                    contact.put("rollNo", user.getRollNo() != null ? user.getRollNo() : "");
                    contact.put("email", user.getEmail() != null ? user.getEmail() : "");
                    return contact;
                })
                .toList();
    }

    private void ensureUsersAreMatched(Long currentUserId, Long otherUserId) {
        if (otherUserId == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Missing recipient user id");
        }
        if (currentUserId.equals(otherUserId)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You cannot message yourself");
        }

        boolean matched = matchRepository.existsMatchBetweenUsers(currentUserId, otherUserId);
        if (!matched) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, MATCH_REQUIRED_MESSAGE);
        }
    }

    private boolean matches(User user, String query) {
        String name = user.getName() == null ? "" : user.getName().toLowerCase();
        String rollNo = user.getRollNo() == null ? "" : user.getRollNo().toLowerCase();
        String email = user.getEmail() == null ? "" : user.getEmail().toLowerCase();

        return name.contains(query) || rollNo.contains(query) || email.contains(query);
    }

    private String displayName(User user) {
        if (user.getName() != null && !user.getName().isBlank()) {
            return user.getName();
        }
        if (user.getRollNo() != null && !user.getRollNo().isBlank()) {
            return user.getRollNo();
        }
        return user.getEmail() != null ? user.getEmail() : "User";
    }

    private MessageResponse toResponse(Message message) {
        MessageResponse response = new MessageResponse();
        response.setId(message.getId());
        response.setContent(message.getContent());
        response.setSentAt(message.getSentAt());
        response.setRead(message.isRead());

        response.setSenderId(message.getSender().getId());
        response.setSenderName(displayName(message.getSender()));
        response.setSenderRollNo(message.getSender().getRollNo());

        response.setRecipientId(message.getRecipient().getId());
        response.setRecipientName(displayName(message.getRecipient()));
        response.setRecipientRollNo(message.getRecipient().getRollNo());

        return response;
    }
}
