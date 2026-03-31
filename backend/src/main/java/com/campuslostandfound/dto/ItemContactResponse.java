package com.campuslostandfound.dto;

public class ItemContactResponse {
    private Long itemId;
    private String phoneNumber;
    private boolean fullAccess;

    public ItemContactResponse() {
    }

    public ItemContactResponse(Long itemId, String phoneNumber, boolean fullAccess) {
        this.itemId = itemId;
        this.phoneNumber = phoneNumber;
        this.fullAccess = fullAccess;
    }

    public Long getItemId() {
        return itemId;
    }

    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public boolean isFullAccess() {
        return fullAccess;
    }

    public void setFullAccess(boolean fullAccess) {
        this.fullAccess = fullAccess;
    }
}
