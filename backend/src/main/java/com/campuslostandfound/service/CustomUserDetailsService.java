package com.campuslostandfound.service;

import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Set;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Autowired
    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user;
        // Check if identifier is email or rollNo
        if (username.contains("@")) {
            user = userRepository.findByEmail(username)
                    .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + username));
        } else {
            user = userRepository.findByRollNo(username)
                    .orElseThrow(() -> new UsernameNotFoundException("User not found with roll number: " + username));
        }
        
        Set<GrantedAuthority> authorities = user.getRole() != null
                ? Collections.singleton(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
                : Collections.emptySet();
        
        // Return username as the identifier used for login
        return new org.springframework.security.core.userdetails.User(
                username, user.getPassword(), user.isVerified(), true, true, true, authorities);
    }
}
