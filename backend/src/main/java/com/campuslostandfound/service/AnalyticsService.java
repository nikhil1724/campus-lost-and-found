package com.campuslostandfound.service;

import com.campuslostandfound.dto.AnalyticsResponse;
import com.campuslostandfound.model.ItemStatus;
import com.campuslostandfound.model.ItemType;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.repository.FlagRepository;
import com.campuslostandfound.repository.LostFoundItemRepository;
import com.campuslostandfound.repository.MatchRepository;
import com.campuslostandfound.repository.MessageRepository;
import com.campuslostandfound.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AnalyticsService {

    private final LostFoundItemRepository itemRepository;
    private final UserRepository userRepository;
    private final MessageRepository messageRepository;
    private final MatchRepository matchRepository;
    private final FlagRepository flagRepository;

    @Autowired
    public AnalyticsService(LostFoundItemRepository itemRepository,
                            UserRepository userRepository,
                            MessageRepository messageRepository,
                            MatchRepository matchRepository,
                            FlagRepository flagRepository) {
        this.itemRepository = itemRepository;
        this.userRepository = userRepository;
        this.messageRepository = messageRepository;
        this.matchRepository = matchRepository;
        this.flagRepository = flagRepository;
    }

    public AnalyticsResponse getAnalytics() {
        return getAnalytics(6);
    }

    public AnalyticsResponse getAnalytics(int months) {
        AnalyticsResponse response = new AnalyticsResponse();

        int safeMonths = Math.max(1, Math.min(months, 24));
        LocalDate startMonth = LocalDate.now().minusMonths(safeMonths - 1L).withDayOfMonth(1);
        List<LostFoundItem> allItems = itemRepository.findAll();
        List<LostFoundItem> filteredItems = allItems.stream()
                .filter(item -> {
                    LocalDate date = resolveItemDate(item);
                    return date != null && !date.isBefore(startMonth);
                })
                .collect(Collectors.toList());

        long total = filteredItems.size();
        long lost = filteredItems.stream().filter(i -> i.getType() == ItemType.LOST).count();
        long found = filteredItems.stream().filter(i -> i.getType() == ItemType.FOUND).count();
        long resolved = filteredItems.stream().filter(i -> i.getStatus() == ItemStatus.RESOLVED).count();
        long usersCount = userRepository.count();

        response.setTotalItems(total);
        response.setLostItems(lost);
        response.setFoundItems(found);
        response.setResolvedItems(resolved);
        response.setActiveUsers(usersCount);
        response.setUsersCount(usersCount);
        response.setTotalMessages(messageRepository.count());
        response.setTotalMatches(matchRepository.count());
        response.setPendingFlags(flagRepository.findByReviewedOrderByCreatedAtDesc(false).size());
        response.setRecoveryRate(total == 0 ? 0.0 : ((double) resolved * 100.0) / total);
        response.setItemTrends(buildMonthlyTrends(filteredItems, safeMonths));

        return response;
    }

    private List<AnalyticsResponse.TrendPoint> buildMonthlyTrends(List<LostFoundItem> items, int months) {
        DateTimeFormatter monthFormatter = DateTimeFormatter.ofPattern("MMM yyyy");
        Map<String, long[]> buckets = new LinkedHashMap<>();

        LocalDate now = LocalDate.now();
        for (int i = months - 1; i >= 0; i--) {
            LocalDate month = now.minusMonths(i).withDayOfMonth(1);
            buckets.put(month.format(monthFormatter), new long[]{0, 0, 0, 0});
        }

        for (LostFoundItem item : items) {
            if (item == null) {
                continue;
            }

            LocalDate sourceDate = resolveItemDate(item);

            if (sourceDate == null) {
                continue;
            }

            String monthKey = sourceDate.withDayOfMonth(1).format(monthFormatter);
            long[] bucket = buckets.get(monthKey);
            if (bucket == null) {
                continue;
            }

            bucket[0]++;
            if (item.getType() == ItemType.LOST) {
                bucket[1]++;
            }
            if (item.getType() == ItemType.FOUND) {
                bucket[2]++;
            }
            if (item.getStatus() == ItemStatus.RESOLVED) {
                bucket[3]++;
            }
        }

        return buckets.entrySet().stream()
                .map(entry -> new AnalyticsResponse.TrendPoint(
                        entry.getKey(),
                        entry.getValue()[0],
                        entry.getValue()[1],
                        entry.getValue()[2],
                        entry.getValue()[3]
                ))
                .toList();
    }

    private LocalDate resolveItemDate(LostFoundItem item) {
        if (item.getDateReported() != null) {
            return item.getDateReported().toLocalDate();
        }
        if (item.getCreatedAt() != null) {
            return item.getCreatedAt().toLocalDate();
        }
        return null;
    }
}
