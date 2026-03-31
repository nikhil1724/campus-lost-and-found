package com.campuslostandfound.controller;

import com.campuslostandfound.dto.FlagRequest;
import com.campuslostandfound.dto.FlagResponse;
import com.campuslostandfound.dto.ItemContactResponse;
import com.campuslostandfound.dto.ItemRequest;
import com.campuslostandfound.model.Category;
import com.campuslostandfound.model.ItemType;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.UserRepository;
import com.campuslostandfound.service.FlagService;
import com.campuslostandfound.service.ItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/items")
@Validated
public class ItemController {

    private final ItemService itemService;
    private final FlagService flagService;
    private final UserRepository userRepository;

    @Autowired
    public ItemController(ItemService itemService, FlagService flagService, UserRepository userRepository) {
        this.itemService = itemService;
        this.flagService = flagService;
        this.userRepository = userRepository;
    }

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> createItem(@Valid @RequestPart("item") ItemRequest request,
                                        @RequestPart(value = "image", required = false) org.springframework.web.multipart.MultipartFile image,
                                        @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null || userDetails.getUsername() == null || userDetails.getUsername().isBlank()) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User user = findUserByIdentifier(userDetails.getUsername())
            .orElseThrow(() -> new RuntimeException("User not found"));

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            String contentType = image.getContentType();
            if (contentType == null ||
                    !(contentType.equalsIgnoreCase("image/jpeg") || contentType.equalsIgnoreCase("image/png"))) {
                return ResponseEntity.badRequest().body("Only JPG and PNG images are allowed");
            }
            try {
                java.nio.file.Path uploadDir = java.nio.file.Paths.get("uploads");
                java.nio.file.Files.createDirectories(uploadDir);

                String originalName = image.getOriginalFilename();
                if (originalName == null || originalName.isBlank()) {
                    originalName = "image";
                }

                // Some clients send full paths (for example C:\\fakepath\\file.jpg) which are invalid in file names.
                String baseName;
                try {
                    baseName = java.nio.file.Paths.get(originalName).getFileName().toString();
                } catch (Exception ex) {
                    baseName = originalName;
                }
                baseName = baseName.replaceAll("[^A-Za-z0-9._-]", "_");

                String filename = System.currentTimeMillis() + "_" + baseName;
                java.nio.file.Path filePath = uploadDir.resolve(filename);

                try (java.io.InputStream inputStream = image.getInputStream()) {
                    java.nio.file.Files.copy(inputStream, filePath, java.nio.file.StandardCopyOption.REPLACE_EXISTING);
                }

                imageUrl = filePath.toString();
            } catch (Exception e) {
                return ResponseEntity.status(500).body("Failed to save image");
            }
        }

        try {
            LostFoundItem saved = itemService.createItem(request, user, imageUrl);
            return ResponseEntity.ok(saved);
        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode()).body(ex.getReason());
        }
    }

    @PutMapping("/{id}/resolve")
    public ResponseEntity<?> resolveItem(@PathVariable Long id,
                                         @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }
        User user = findUserByIdentifier(userDetails.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        boolean isAdmin = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        try {
            LostFoundItem resolved = itemService.resolveItem(id, user, isAdmin);
            return ResponseEntity.ok(resolved);
        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode()).body(ex.getReason());
        }
    }

    @PostMapping("/{id}/flag")
    public ResponseEntity<?> flagItem(@PathVariable Long id,
                                      @Valid @RequestBody FlagRequest request,
                                      @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }
        User user = findUserByIdentifier(userDetails.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        try {
            FlagResponse response = flagService.flagItem(id, user, request);
            return ResponseEntity.ok(response);
        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode()).body(ex.getReason());
        }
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

    @GetMapping
    public List<LostFoundItem> getAllItems(@RequestParam(value = "category", required = false) Category category,
                                           @RequestParam(value = "itemType", required = false) ItemType itemType,
                                           @RequestParam(value = "location", required = false) String location,
                                           @RequestParam(value = "search", required = false) String search) {
        return itemService.getItemsByFilters(category, itemType, location, search)
            .stream()
            .map(this::toMaskedItem)
            .toList();
    }

    @GetMapping("/category/{category}")
    public List<LostFoundItem> getByCategory(@PathVariable Category category) {
        return itemService.getItemsByCategory(category)
            .stream()
            .map(this::toMaskedItem)
            .toList();
    }

    @GetMapping("/{id}/contact")
    public ResponseEntity<?> getItemContact(@PathVariable Long id,
                                            @AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Unauthorized");
        }

        User user = findUserByIdentifier(userDetails.getUsername())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        try {
            ItemContactResponse response = itemService.getItemContact(id, user);
            return ResponseEntity.ok(response);
        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode()).body(ex.getReason());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getItemDetails(@PathVariable Long id) {
        try {
            LostFoundItem item = itemService.getItemById(id);
            return ResponseEntity.ok(item);
        } catch (ResponseStatusException ex) {
            return ResponseEntity.status(ex.getStatusCode()).body(ex.getReason());
        }
    }

    private LostFoundItem toMaskedItem(LostFoundItem source) {
        LostFoundItem masked = new LostFoundItem();
        masked.setId(source.getId());
        masked.setType(source.getType());
        masked.setTitle(source.getTitle());
        masked.setDescription(source.getDescription());
        masked.setDateReported(source.getDateReported());
        masked.setLocation(source.getLocation());
        masked.setPhoneNo(maskPhoneNumber(source.getPhoneNo()));
        masked.setImageUrl(source.getImageUrl());
        masked.setCategory(source.getCategory());
        masked.setTags(source.getTags());
        masked.setStatus(source.getStatus());
        masked.setUser(source.getUser());
        masked.setCreatedAt(source.getCreatedAt());
        return masked;
    }

    private String maskPhoneNumber(String phoneNo) {
        if (phoneNo == null || phoneNo.isBlank()) {
            return null;
        }
        String digits = phoneNo.replaceAll("\\D", "");
        String lastThree = digits.length() >= 3 ? digits.substring(digits.length() - 3) : "000";
        return "+91-XXXX-XXX-" + lastThree;
    }
}
