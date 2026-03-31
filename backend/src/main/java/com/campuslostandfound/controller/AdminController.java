package com.campuslostandfound.controller;

import com.campuslostandfound.dto.AdminUserResponse;
import com.campuslostandfound.dto.AnalyticsResponse;
import com.campuslostandfound.dto.FlagResponse;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.model.User;
import com.campuslostandfound.service.AnalyticsService;
import com.campuslostandfound.service.FlagService;
import com.campuslostandfound.service.ItemService;
import com.campuslostandfound.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final UserService userService;
    private final ItemService itemService;
    private final FlagService flagService;
    private final AnalyticsService analyticsService;

    @Autowired
    public AdminController(UserService userService,
                           ItemService itemService,
                           FlagService flagService,
                           AnalyticsService analyticsService) {
        this.userService = userService;
        this.itemService = itemService;
        this.flagService = flagService;
        this.analyticsService = analyticsService;
    }

    // ── Users ──────────────────────────────────────────────

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/users")
    public ResponseEntity<List<AdminUserResponse>> getUsers() {
        return ResponseEntity.ok(userService.getUsersForAdmin());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/verify/{userId}")
    public ResponseEntity<?> verifyUser(@PathVariable Long userId) {
        User updated = userService.verifyUser(userId);
        return ResponseEntity.ok("User verified: " + updated.getEmail());
    }

    // ── Items ──────────────────────────────────────────────

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/items")
    public ResponseEntity<List<LostFoundItem>> getAllItems() {
        return ResponseEntity.ok(itemService.getAllItems());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/items/{id}")
    public ResponseEntity<?> deleteItem(@PathVariable Long id) {
        itemService.deleteItem(id);
        return ResponseEntity.ok("Item deleted");
    }

    // ── Flags ──────────────────────────────────────────────

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/flags")
    public ResponseEntity<List<FlagResponse>> getFlags() {
        return ResponseEntity.ok(flagService.getAllFlags());
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/review/{flagId}")
    public ResponseEntity<FlagResponse> reviewFlag(@PathVariable Long flagId) {
        return ResponseEntity.ok(flagService.reviewFlag(flagId));
    }

    // ── Analytics ──────────────────────────────────────────

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/analytics")
    public ResponseEntity<AnalyticsResponse> getAnalytics(@RequestParam(value = "months", defaultValue = "6") int months) {
        return ResponseEntity.ok(analyticsService.getAnalytics(months));
    }
}

