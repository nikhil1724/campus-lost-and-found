package com.campuslostandfound.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "matches",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"lost_item_id", "found_item_id"})
        }
)
public class Match {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "lost_item_id", nullable = false)
    private LostFoundItem lostItem;

    @ManyToOne
    @JoinColumn(name = "found_item_id", nullable = false)
    private LostFoundItem foundItem;

    @Column(name = "match_score", nullable = false)
    private Integer matchScore;

    @Column(name = "embedding_score")
    private Double embeddingScore;

    @Column(name = "explanation_json", columnDefinition = "LONGTEXT")
    private String explanationJson;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MatchStatus status = MatchStatus.POSSIBLE;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LostFoundItem getLostItem() {
        return lostItem;
    }

    public void setLostItem(LostFoundItem lostItem) {
        this.lostItem = lostItem;
    }

    public LostFoundItem getFoundItem() {
        return foundItem;
    }

    public void setFoundItem(LostFoundItem foundItem) {
        this.foundItem = foundItem;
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

    public Double getEmbeddingScore() {
        return embeddingScore;
    }

    public void setEmbeddingScore(Double embeddingScore) {
        this.embeddingScore = embeddingScore;
    }

    public String getExplanationJson() {
        return explanationJson;
    }

    public void setExplanationJson(String explanationJson) {
        this.explanationJson = explanationJson;
    }
}
