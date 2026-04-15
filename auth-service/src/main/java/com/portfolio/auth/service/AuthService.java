package com.portfolio.auth.service;
import com.portfolio.auth.dto.request.LoginRequest;
import com.portfolio.auth.dto.request.RegisterRequest;
import com.portfolio.auth.dto.response.AuthResponse;
public interface AuthService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refreshToken(String refreshToken);
    void logout(String refreshToken);
}
