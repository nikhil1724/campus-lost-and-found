package com.campuslostandfound.service;

import com.campuslostandfound.dto.AnalyticsResponse;
import com.campuslostandfound.model.Flag;
import com.campuslostandfound.model.ItemStatus;
import com.campuslostandfound.model.ItemType;
import com.campuslostandfound.model.LostFoundItem;
import com.campuslostandfound.repository.FlagRepository;
import com.campuslostandfound.repository.LostFoundItemRepository;
import com.campuslostandfound.repository.MatchRepository;
import com.campuslostandfound.repository.MessageRepository;
import com.campuslostandfound.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AnalyticsServiceTest {

    @Mock
    private LostFoundItemRepository itemRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private MessageRepository messageRepository;

    @Mock
    private MatchRepository matchRepository;

    @Mock
    private FlagRepository flagRepository;

    @InjectMocks
    private AnalyticsService analyticsService;

    @Test
    void getAnalyticsAggregatesCountsAndRecoveryRate() {
        LostFoundItem lostResolved = item(ItemType.LOST, ItemStatus.RESOLVED, LocalDateTime.now().minusDays(2), null);
        LostFoundItem foundOpen = item(ItemType.FOUND, ItemStatus.OPEN, LocalDateTime.now().minusDays(1), null);
        LostFoundItem oldItem = item(ItemType.LOST, ItemStatus.OPEN, LocalDateTime.now().minusMonths(8), null);

        when(itemRepository.findAll()).thenReturn(List.of(lostResolved, foundOpen, oldItem));
        when(userRepository.count()).thenReturn(10L);
        when(messageRepository.count()).thenReturn(5L);
        when(matchRepository.count()).thenReturn(3L);
        when(flagRepository.findByReviewedOrderByCreatedAtDesc(false)).thenReturn(List.of(new Flag(), new Flag()));

        AnalyticsResponse response = analyticsService.getAnalytics(6);

        assertEquals(2L, response.getTotalItems());
        assertEquals(1L, response.getLostItems());
        assertEquals(1L, response.getFoundItems());
        assertEquals(1L, response.getResolvedItems());
        assertEquals(10L, response.getActiveUsers());
        assertEquals(10L, response.getUsersCount());
        assertEquals(5L, response.getTotalMessages());
        assertEquals(3L, response.getTotalMatches());
        assertEquals(2L, response.getPendingFlags());
        assertEquals(50.0, response.getRecoveryRate(), 0.0001);
        assertEquals(6, response.getItemTrends().size());

        long trendTotal = response.getItemTrends().stream().mapToLong(AnalyticsResponse.TrendPoint::getTotal).sum();
        assertEquals(2L, trendTotal);
    }

    @Test
    void getAnalyticsUsesCreatedAtWhenDateReportedIsNull() {
        LostFoundItem createdAtOnly = item(ItemType.FOUND, ItemStatus.RESOLVED, null, LocalDateTime.now().minusDays(3));

        when(itemRepository.findAll()).thenReturn(List.of(createdAtOnly));
        when(userRepository.count()).thenReturn(1L);
        when(messageRepository.count()).thenReturn(0L);
        when(matchRepository.count()).thenReturn(0L);
        when(flagRepository.findByReviewedOrderByCreatedAtDesc(false)).thenReturn(List.of());

        AnalyticsResponse response = analyticsService.getAnalytics(1);

        assertEquals(1L, response.getTotalItems());
        assertEquals(1L, response.getFoundItems());
        assertEquals(1L, response.getResolvedItems());
        assertEquals(100.0, response.getRecoveryRate(), 0.0001);
    }

    @Test
    void getAnalyticsClampsMonthsRange() {
        when(itemRepository.findAll()).thenReturn(List.of());
        when(userRepository.count()).thenReturn(0L);
        when(messageRepository.count()).thenReturn(0L);
        when(matchRepository.count()).thenReturn(0L);
        when(flagRepository.findByReviewedOrderByCreatedAtDesc(false)).thenReturn(List.of());

        AnalyticsResponse minMonths = analyticsService.getAnalytics(0);
        AnalyticsResponse maxMonths = analyticsService.getAnalytics(100);

        assertEquals(1, minMonths.getItemTrends().size());
        assertEquals(24, maxMonths.getItemTrends().size());
        assertTrue(minMonths.getItemTrends().get(0).getMonth().length() > 0);
    }

    @Test
    void getAnalyticsReturnsZeroRecoveryWhenNoItems() {
        when(itemRepository.findAll()).thenReturn(List.of());
        when(userRepository.count()).thenReturn(2L);
        when(messageRepository.count()).thenReturn(1L);
        when(matchRepository.count()).thenReturn(1L);
        when(flagRepository.findByReviewedOrderByCreatedAtDesc(false)).thenReturn(List.of());

        AnalyticsResponse response = analyticsService.getAnalytics();

        assertEquals(0L, response.getTotalItems());
        assertEquals(0.0, response.getRecoveryRate(), 0.0001);
        assertEquals(2L, response.getUsersCount());
        assertEquals(6, response.getItemTrends().size());
    }

    private LostFoundItem item(ItemType type, ItemStatus status, LocalDateTime dateReported, LocalDateTime createdAt) {
        LostFoundItem item = new LostFoundItem();
        item.setType(type);
        item.setStatus(status);
        item.setDateReported(dateReported);
        item.setCreatedAt(createdAt);
        return item;
    }
}
