package com.campuslostandfound.dto;

import com.campuslostandfound.model.MatchStatus;

import java.time.LocalDateTime;

public class MatchResponse {

    private Long id;
    private Long lostItemId;
    private String lostItemTitle;
    private String lostItemLocation;
    private String lostItemCategory;
    private Long lostItemOwnerId;
    private String lostItemOwnerName;
    private Long foundItemId;
    private String foundItemTitle;
    private String foundItemLocation;
    private String foundItemCategory;
    private Long foundItemOwnerId;
    private String foundItemOwnerName;
    private Integer matchScore;
    private MatchStatus status;
    private LocalDateTime createdAt;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getLostItemId() {
        return lostItemId;
    }

    public void setLostItemId(Long lostItemId) {
        this.lostItemId = lostItemId;
    }

    public String getLostItemTitle() {
        return lostItemTitle;
    }

    public void setLostItemTitle(String lostItemTitle) {
        this.lostItemTitle = lostItemTitle;
    }

    public Long getFoundItemId() {
        return foundItemId;
    }

    public void setFoundItemId(Long foundItemId) {
        this.foundItemId = foundItemId;
    }

    public String getFoundItemTitle() {
        return foundItemTitle;
    }

    public void setFoundItemTitle(String foundItemTitle) {
        this.foundItemTitle = foundItemTitle;
    }

    public Integer getMatchScore() {
        return matchScore;
    }

    public void setMatchScore(Integer matchScore) {
        this.matchScore = matchScore;
    }

    public MatchStatus getStatus() {
        return status;
    }

    public void setStatus(MatchStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getLostItemLocation() { return lostItemLocation; }
    public void setLostItemLocation(String lostItemLocation) { this.lostItemLocation = lostItemLocation; }

    public String getLostItemCategory() { return lostItemCategory; }
    public void setLostItemCategory(String lostItemCategory) { this.lostItemCategory = lostItemCategory; }

    public Long getLostItemOwnerId() { return lostItemOwnerId; }
    public void setLostItemOwnerId(Long lostItemOwnerId) { this.lostItemOwnerId = lostItemOwnerId; }

    public String getLostItemOwnerName() { return lostItemOwnerName; }
    public void setLostItemOwnerName(String lostItemOwnerName) { this.lostItemOwnerName = lostItemOwnerName; }

    public String getFoundItemLocation() { return foundItemLocation; }
    public void setFoundItemLocation(String foundItemLocation) { this.foundItemLocation = foundItemLocation; }

    public String getFoundItemCategory() { return foundItemCategory; }
    public void setFoundItemCategory(String foundItemCategory) { this.foundItemCategory = foundItemCategory; }

    public Long getFoundItemOwnerId() { return foundItemOwnerId; }
    public void setFoundItemOwnerId(Long foundItemOwnerId) { this.foundItemOwnerId = foundItemOwnerId; }

    public String getFoundItemOwnerName() { return foundItemOwnerName; }
    public void setFoundItemOwnerName(String foundItemOwnerName) { this.foundItemOwnerName = foundItemOwnerName; }
}
