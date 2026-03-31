package com.campuslostandfound.service;

import com.campuslostandfound.dto.AdminUserResponse;
import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;

@Service
public class UserService {

    private static final String CAMPUS_EMAIL_DOMAIN = "@mlrit.ac.in";

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public RegistrationResult registerUser(User user) {
        // Validate roll number
        if (user.getRollNo() == null || user.getRollNo().trim().isEmpty()) {
            return new RegistrationResult(null, "Roll number is required");
        }
        
        // Validate email
        if (user.getEmail() == null || !user.getEmail().contains("@")) {
            return new RegistrationResult(null, "Invalid email address");
        }
        if (!user.getEmail().toLowerCase().endsWith(CAMPUS_EMAIL_DOMAIN)) {
            return new RegistrationResult(null, "Only @mlrit.ac.in email addresses are allowed");
        }
        
        // Check if rollNo already exists
        if (userRepository.findByRollNo(user.getRollNo()).isPresent()) {
            return new RegistrationResult(null, "Roll number already registered");
        }
        
        // Check if email already exists
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return new RegistrationResult(null, "Email already registered");
        }

        // Encrypt password before saving
        String encoded = passwordEncoder.encode(user.getPassword());
        user.setPassword(encoded);

        // Auto-verify all users for development
        user.setVerified(true);

        User saved = userRepository.save(user);
        return new RegistrationResult(saved, "Registration successful");
    }

    public User verifyUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setVerified(true);
        return userRepository.save(user);
    }

    public List<AdminUserResponse> getUsersForAdmin() {
        return userRepository.findAll()
                .stream()
                .sorted(Comparator.comparing(User::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                .map(this::toAdminUserResponse)
                .toList();
    }

    private AdminUserResponse toAdminUserResponse(User user) {
        AdminUserResponse response = new AdminUserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setRollNo(user.getRollNo());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        response.setVerified(user.isVerified());
        response.setCreatedAt(user.getCreatedAt());
        return response;
    }
}
