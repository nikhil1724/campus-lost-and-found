package com.campuslostandfound.config;

import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.UserRepository;
import com.campusportal.model.Role;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminUserSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.seedEnabled:true}")
    private boolean seedEnabled;

    @Value("${app.admin.name:Campus Admin}")
    private String adminName;

    @Value("${app.admin.rollNo:ADMIN001}")
    private String adminRollNo;

    @Value("${app.admin.email:admin@campus.local}")
    private String adminEmail;

    @Value("${app.admin.password:Admin@123}")
    private String adminPassword;

    public AdminUserSeeder(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!seedEnabled) {
            return;
        }

        User admin = userRepository.findByEmail(adminEmail)
                .or(() -> userRepository.findByRollNo(adminRollNo))
                .orElseGet(User::new);

        // Keep this idempotent so restarts don't create duplicates.
        admin.setName(adminName);
        admin.setRollNo(adminRollNo);
        admin.setEmail(adminEmail);
        admin.setPassword(passwordEncoder.encode(adminPassword));
        admin.setRole(Role.ADMIN);
        admin.setVerified(true);

        userRepository.save(admin);
    }
}
