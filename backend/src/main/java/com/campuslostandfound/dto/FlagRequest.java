package com.campuslostandfound.dto;

import jakarta.validation.constraints.NotBlank;

public class FlagRequest {

    @NotBlank
    private String reason;

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
}
