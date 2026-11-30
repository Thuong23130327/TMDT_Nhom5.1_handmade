package com.example.Handmade.dto.request;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GoogleLoginRequest {
    private String idToken;
    private String email;
    private String fullName;
    private String avatarUrl;
}

