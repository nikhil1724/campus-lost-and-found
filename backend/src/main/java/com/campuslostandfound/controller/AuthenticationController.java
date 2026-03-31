package com.campuslostandfound.controller;

import com.campuslostandfound.dto.LoginRequest;
import com.campuslostandfound.dto.RegisterRequest;
import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.UserRepository;
import com.campuslostandfound.service.RegistrationResult;
import com.campuslostandfound.service.UserService;
import com.campuslostandfound.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@Validated
public class AuthenticationController {

    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final UserRepository userRepository;

    @Autowired
    public AuthenticationController(UserService userService,
                                    AuthenticationManager authenticationManager,
                                    JwtUtils jwtUtils,
                                    UserRepository userRepository) {
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setRollNo(request.getRollNo());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole(com.campusportal.model.Role.STUDENT);
        RegistrationResult result = userService.registerUser(user);
        return ResponseEntity.ok(result.getMessage());
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        try {
            // Flexible login: identifier can be rollNo or email
            String identifier = request.getIdentifier();
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(identifier, request.getPassword())
            );
            SecurityContextHolder.getContext().setAuthentication(authentication);
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            String token = jwtUtils.generateToken(userDetails);

                User user = findUserByIdentifier(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("Authenticated user not found"));

            Map<String, Object> response = Map.of(
                    "token", token,
                    "user", toUserResponse(user)
            );

            return ResponseEntity.ok(response);
        } catch (BadCredentialsException ex) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> currentUser(Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof UserDetails userDetails)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }

        return findUserByIdentifier(userDetails.getUsername())
                .<ResponseEntity<?>>map(user -> ResponseEntity.ok(Map.of("user", toUserResponse(user))))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found"));
    }

    private Optional<User> findUserByIdentifier(String identifier) {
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

    private Map<String, Object> toUserResponse(User user) {
        return Map.of(
                "id", user.getId(),
                "name", user.getName() != null ? user.getName() : "",
                "username", user.getName() != null && !user.getName().isBlank() ? user.getName() : user.getRollNo(),
                "rollNo", user.getRollNo() != null ? user.getRollNo() : "",
                "email", user.getEmail() != null ? user.getEmail() : "",
                "role", user.getRole() != null ? user.getRole().name() : ""
        );
    }
}
