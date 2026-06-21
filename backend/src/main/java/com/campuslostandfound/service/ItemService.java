package com.campuslostandfound.service;

import com.campuslostandfound.dto.ItemContactResponse;
import com.campuslostandfound.dto.ItemRequest;
import com.campuslostandfound.model.Category;
import com.campuslostandfound.model.ItemStatus;
import com.campuslostandfound.model.ItemType;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.model.User;
import com.campuslostandfound.repository.LostFoundItemRepository;
import com.campuslostandfound.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;

@Service
public class ItemService {

    private final LostFoundItemRepository itemRepository;
    private final MatchService matchService;
    private final MatchRepository matchRepository;

    @Value("${app.admin.enforceUserVerification:false}")
    private boolean enforceUserVerification;

    @Autowired
    public ItemService(LostFoundItemRepository itemRepository, MatchService matchService, MatchRepository matchRepository) {
        this.itemRepository = itemRepository;
        this.matchService = matchService;
        this.matchRepository = matchRepository;
    }

    @Autowired
    private com.campuslostandfound.ai.AIClassificationService aiClassificationService;

    public LostFoundItem createItem(ItemRequest request, User user, String imageUrl) {
        if (enforceUserVerification && !user.isVerified()) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Account not verified by admin");
        }

        LostFoundItem item = new LostFoundItem();
        item.setType(request.getType());
        item.setTitle(request.getTitle());
        item.setDescription(request.getDescription());
        item.setLocation(request.getLocation());
        item.setPhoneNo(request.getPhoneNo());
        item.setImageUrl(imageUrl);
        // Auto-detect category when not provided
        if (request.getCategory() == null) {
            try {
                com.campuslostandfound.model.Category detected = aiClassificationService.predictCategory(request.getTitle() + " " + request.getDescription());
                item.setCategory(detected);
            } catch (Exception e) {
                item.setCategory(request.getCategory());
            }
        } else {
            item.setCategory(request.getCategory());
        }
        item.setTags(request.getTags());
        item.setStatus(ItemStatus.OPEN);
        item.setDateReported(LocalDateTime.now());
        item.setUser(user);
        LostFoundItem saved = itemRepository.save(item);
        matchService.processNewItem(saved);
        return saved;
    }

    public LostFoundItem resolveItem(Long itemId, User requestingUser, boolean isAdmin) {
        LostFoundItem item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found"));
        if (!isAdmin && !item.getUser().getId().equals(requestingUser.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only resolve your own items");
        }
        item.setStatus(ItemStatus.RESOLVED);
        return itemRepository.save(item);
    }

    public void deleteItem(Long itemId) {
        if (!itemRepository.existsById(itemId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found");
        }
        itemRepository.deleteById(itemId);
    }

    public List<LostFoundItem> getAllItems() {
        return itemRepository.findAll();
    }

    public List<LostFoundItem> getItemsByCategory(Category category) {
        return itemRepository.findByCategory(category);
    }

    public List<LostFoundItem> getItemsByFilters(Category category, ItemType itemType) {
        return getItemsByFilters(category, itemType, null, null);
    }

    public List<LostFoundItem> getItemsByFilters(Category category, ItemType itemType, String location, String search) {
        List<LostFoundItem> base;
        if (category != null && itemType != null) {
            base = itemRepository.findByCategoryAndType(category, itemType);
        } else if (category != null) {
            base = itemRepository.findByCategory(category);
        } else if (itemType != null) {
            base = itemRepository.findByType(itemType);
        } else {
            base = itemRepository.findAll();
        }

        String normalizedLocation = location == null ? "" : location.trim().toLowerCase(Locale.ROOT);
        String normalizedSearch = search == null ? "" : search.trim().toLowerCase(Locale.ROOT);

        return base.stream()
                .filter(item -> normalizedLocation.isBlank() || (item.getLocation() != null
                        && item.getLocation().toLowerCase(Locale.ROOT).contains(normalizedLocation)))
                .filter(item -> {
                    if (normalizedSearch.isBlank()) {
                        return true;
                    }
                    String title = item.getTitle() != null ? item.getTitle().toLowerCase(Locale.ROOT) : "";
                    String description = item.getDescription() != null ? item.getDescription().toLowerCase(Locale.ROOT) : "";
                    String tags = item.getTags() != null ? item.getTags().toLowerCase(Locale.ROOT) : "";
                    return title.contains(normalizedSearch)
                            || description.contains(normalizedSearch)
                            || tags.contains(normalizedSearch);
                })
                .toList();
    }

    public ItemContactResponse getItemContact(Long itemId, User requestingUser) {
        LostFoundItem item = itemRepository.findById(itemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found"));

        if (item.getPhoneNo() == null || item.getPhoneNo().isBlank()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Contact is not available for this item");
        }

        boolean isOwner = item.getUser() != null
                && item.getUser().getId() != null
                && item.getUser().getId().equals(requestingUser.getId());

        boolean hasMatchAccess = !isOwner
                && matchRepository.hasMatchedAccessToItemContact(itemId, requestingUser.getId());

        boolean fullAccess = isOwner || hasMatchAccess;
        String phoneNumber = fullAccess ? item.getPhoneNo() : maskPhoneNumber(item.getPhoneNo());

        return new ItemContactResponse(item.getId(), phoneNumber, fullAccess);
    }

    private String maskPhoneNumber(String phoneNo) {
        String digits = phoneNo.replaceAll("\\D", "");
        String lastThree = digits.length() >= 3 ? digits.substring(digits.length() - 3) : "000";
        return "+91-XXXX-XXX-" + lastThree;
    }

    public LostFoundItem getItemById(Long itemId) {
        return itemRepository.findById(itemId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Item not found"));
    }
}
