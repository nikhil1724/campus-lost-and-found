package com.campuslostandfound.service;

import com.campuslostandfound.dto.MatchResponse;
import com.campuslostandfound.model.ItemStatus;
import com.campuslostandfound.model.ItemType;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.model.Match;
import com.campuslostandfound.model.MatchStatus;
import com.campuslostandfound.repository.LostFoundItemRepository;
import com.campuslostandfound.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class MatchService {

    private static final int TITLE_WEIGHT = 40;
    private static final int CATEGORY_WEIGHT = 30;
    private static final int LOCATION_WEIGHT = 30;
    private static final int MIN_SCORE_TO_SAVE = 50;

    private final MatchRepository matchRepository;
    private final LostFoundItemRepository itemRepository;

    @Autowired
    public MatchService(MatchRepository matchRepository, LostFoundItemRepository itemRepository) {
        this.matchRepository = matchRepository;
        this.itemRepository = itemRepository;
    }

    public void processNewItem(LostFoundItem newItem) {
        if (newItem == null || newItem.getId() == null || newItem.getType() == null) {
            return;
        }

        ItemType oppositeType = newItem.getType() == ItemType.LOST ? ItemType.FOUND : ItemType.LOST;

        List<LostFoundItem> candidates = itemRepository.findByTypeAndStatus(oppositeType, ItemStatus.OPEN)
                .stream()
                .filter(item -> !item.getId().equals(newItem.getId()))
                .collect(Collectors.toList());

        for (LostFoundItem candidate : candidates) {
            LostFoundItem lostItem = newItem.getType() == ItemType.LOST ? newItem : candidate;
            LostFoundItem foundItem = newItem.getType() == ItemType.FOUND ? newItem : candidate;

            int score = calculateMatchScore(lostItem, foundItem);
            if (score < MIN_SCORE_TO_SAVE) {
                continue;
            }

            Match match = matchRepository
                    .findByLostItemIdAndFoundItemId(lostItem.getId(), foundItem.getId())
                    .orElseGet(Match::new);

            match.setLostItem(lostItem);
            match.setFoundItem(foundItem);
            match.setMatchScore(score);
            if (match.getStatus() == null) {
                match.setStatus(MatchStatus.POSSIBLE);
            }

            matchRepository.save(match);
        }
    }

    public List<MatchResponse> getMatchesForUser(Long userId) {
        return matchRepository.findByLostItemUserIdOrFoundItemUserIdOrderByCreatedAtDesc(userId, userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public int calculateMatchScore(LostFoundItem lostItem, LostFoundItem foundItem) {
        double titleSimilarity = normalizedSimilarity(lostItem.getTitle(), foundItem.getTitle());
        int titleScore = (int) Math.round(titleSimilarity * TITLE_WEIGHT);

        int categoryScore = 0;
        if (lostItem.getCategory() != null && lostItem.getCategory().equals(foundItem.getCategory())) {
            categoryScore = CATEGORY_WEIGHT;
        }

        double locationSimilarity = normalizedSimilarity(lostItem.getLocation(), foundItem.getLocation());
        int locationScore = (int) Math.round(locationSimilarity * LOCATION_WEIGHT);

        return titleScore + categoryScore + locationScore;
    }

    private double normalizedSimilarity(String left, String right) {
        Set<String> leftTokens = tokenize(left);
        Set<String> rightTokens = tokenize(right);

        if (leftTokens.isEmpty() || rightTokens.isEmpty()) {
            return 0.0;
        }

        long intersection = leftTokens.stream().filter(rightTokens::contains).count();
        long union = leftTokens.size() + rightTokens.size() - intersection;
        if (union == 0) {
            return 0.0;
        }

        return (double) intersection / union;
    }

    private Set<String> tokenize(String text) {
        if (text == null || text.isBlank()) {
            return Set.of();
        }

        return Arrays.stream(text.toLowerCase(Locale.ROOT).split("[^a-z0-9]+"))
                .filter(token -> !token.isBlank())
                .collect(Collectors.toSet());
    }

    private MatchResponse toResponse(Match match) {
        MatchResponse response = new MatchResponse();
        response.setId(match.getId());

        LostFoundItem lost = match.getLostItem();
        response.setLostItemId(lost.getId());
        response.setLostItemTitle(lost.getTitle());
        response.setLostItemLocation(lost.getLocation());
        response.setLostItemCategory(lost.getCategory() != null ? lost.getCategory().name() : null);
        if (lost.getUser() != null) {
            response.setLostItemOwnerId(lost.getUser().getId());
            response.setLostItemOwnerName(lost.getUser().getName() != null ? lost.getUser().getName() : lost.getUser().getRollNo());
        }

        LostFoundItem found = match.getFoundItem();
        response.setFoundItemId(found.getId());
        response.setFoundItemTitle(found.getTitle());
        response.setFoundItemLocation(found.getLocation());
        response.setFoundItemCategory(found.getCategory() != null ? found.getCategory().name() : null);
        if (found.getUser() != null) {
            response.setFoundItemOwnerId(found.getUser().getId());
            response.setFoundItemOwnerName(found.getUser().getName() != null ? found.getUser().getName() : found.getUser().getRollNo());
        }

        response.setMatchScore(match.getMatchScore());
        response.setStatus(match.getStatus());
        response.setCreatedAt(match.getCreatedAt());
        return response;
    }
}
