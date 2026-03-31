package com.campuslostandfound.dto;

import java.util.ArrayList;
import java.util.List;

public class AnalyticsResponse {

    private long totalItems;
    private long lostItems;
    private long foundItems;
    private long resolvedItems;
    private long activeUsers;
    private long usersCount;
    private long totalMessages;
    private long totalMatches;
    private long pendingFlags;
    private double recoveryRate;
    private List<TrendPoint> itemTrends = new ArrayList<>();

    public long getTotalItems() { return totalItems; }
    public void setTotalItems(long totalItems) { this.totalItems = totalItems; }

    public long getLostItems() { return lostItems; }
    public void setLostItems(long lostItems) { this.lostItems = lostItems; }

    public long getFoundItems() { return foundItems; }
    public void setFoundItems(long foundItems) { this.foundItems = foundItems; }

    public long getResolvedItems() { return resolvedItems; }
    public void setResolvedItems(long resolvedItems) { this.resolvedItems = resolvedItems; }

    public long getActiveUsers() { return activeUsers; }
    public void setActiveUsers(long activeUsers) { this.activeUsers = activeUsers; }

    public long getUsersCount() { return usersCount; }
    public void setUsersCount(long usersCount) { this.usersCount = usersCount; }

    public long getTotalMessages() { return totalMessages; }
    public void setTotalMessages(long totalMessages) { this.totalMessages = totalMessages; }

    public long getTotalMatches() { return totalMatches; }
    public void setTotalMatches(long totalMatches) { this.totalMatches = totalMatches; }

    public long getPendingFlags() { return pendingFlags; }
    public void setPendingFlags(long pendingFlags) { this.pendingFlags = pendingFlags; }

    public double getRecoveryRate() { return recoveryRate; }
    public void setRecoveryRate(double recoveryRate) { this.recoveryRate = recoveryRate; }

    public List<TrendPoint> getItemTrends() { return itemTrends; }
    public void setItemTrends(List<TrendPoint> itemTrends) { this.itemTrends = itemTrends; }

    public static class TrendPoint {
        private String month;
        private long total;
        private long lost;
        private long found;
        private long resolved;

        public TrendPoint() {
        }

        public TrendPoint(String month, long total, long lost, long found, long resolved) {
            this.month = month;
            this.total = total;
            this.lost = lost;
            this.found = found;
            this.resolved = resolved;
        }

        public String getMonth() { return month; }
        public void setMonth(String month) { this.month = month; }

        public long getTotal() { return total; }
        public void setTotal(long total) { this.total = total; }

        public long getLost() { return lost; }
        public void setLost(long lost) { this.lost = lost; }

        public long getFound() { return found; }
        public void setFound(long found) { this.found = found; }

        public long getResolved() { return resolved; }
        public void setResolved(long resolved) { this.resolved = resolved; }
    }
}
