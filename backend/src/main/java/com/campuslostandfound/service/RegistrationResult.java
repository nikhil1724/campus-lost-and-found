package com.campuslostandfound.service;

import com.campuslostandfound.model.User;

public class RegistrationResult {
    private User user;
    private String message;

    public RegistrationResult() {}

    public RegistrationResult(User user, String message) {
        this.user = user;
        this.message = message;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
