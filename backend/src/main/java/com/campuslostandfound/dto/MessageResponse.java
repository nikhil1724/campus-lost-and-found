package com.campuslostandfound.dto;

import java.time.LocalDateTime;

public class MessageResponse {

    private Long id;
    private String content;
    private LocalDateTime sentAt;
    private boolean isRead;

    private Long senderId;
    private String senderName;
    private String senderRollNo;

    private Long recipientId;
    private String recipientName;
    private String recipientRollNo;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getSentAt() {
        return sentAt;
    }

    public void setSentAt(LocalDateTime sentAt) {
        this.sentAt = sentAt;
    }

    public Long getSenderId() {
        return senderId;
    }

    public void setSenderId(Long senderId) {
        this.senderId = senderId;
    }

    public String getSenderName() {
        return senderName;
    }

    public void setSenderName(String senderName) {
        this.senderName = senderName;
    }

    public String getSenderRollNo() {
        return senderRollNo;
    }

    public void setSenderRollNo(String senderRollNo) {
        this.senderRollNo = senderRollNo;
    }

    public Long getRecipientId() {
        return recipientId;
    }

    public void setRecipientId(Long recipientId) {
        this.recipientId = recipientId;
    }

    public String getRecipientName() {
        return recipientName;
    }

    public void setRecipientName(String recipientName) {
        this.recipientName = recipientName;
    }

    public String getRecipientRollNo() {
        return recipientRollNo;
    }

    public void setRecipientRollNo(String recipientRollNo) {
        this.recipientRollNo = recipientRollNo;
    }

    public boolean isRead() {
        return isRead;
    }

    public void setRead(boolean read) {
        isRead = read;
    }
}
