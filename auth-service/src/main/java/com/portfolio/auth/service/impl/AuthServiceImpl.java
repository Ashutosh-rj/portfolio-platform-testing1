package com.portfolio.auth.service.impl;
import com.portfolio.auth.dto.request.LoginRequest;
import com.portfolio.auth.dto.request.RegisterRequest;
import com.portfolio.auth.dto.response.AuthResponse;
import com.portfolio.auth.entity.RefreshToken;
import com.portfolio.auth.entity.User;
import com.portfolio.auth.enums.Role;
import com.portfolio.auth.exception.custom.InvalidCredentialsException;
import com.portfolio.auth.exception.custom.InvalidTokenException;
import com.portfolio.auth.exception.custom.UserAlreadyExistsException;
import com.portfolio.auth.repository.RefreshTokenRepository;
import com.portfolio.auth.repository.UserRepository;
import com.portfolio.auth.service.AuthService;
import com.portfolio.auth.util.JwtUtil;
import jakarta.transaction.Transactional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
@Service
public class AuthServiceImpl implements AuthService {
    private static final Logger log=LoggerFactory.getLogger(AuthServiceImpl.class);
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    public AuthServiceImpl(UserRepository ur,RefreshTokenRepository rtr,PasswordEncoder pe,JwtUtil ju) {
        this.userRepository=ur; this.refreshTokenRepository=rtr; this.passwordEncoder=pe; this.jwtUtil=ju;
    }
    @Override @Transactional
    public AuthResponse register(RegisterRequest request) {
        if(userRepository.existsByEmail(request.getEmail())) throw new UserAlreadyExistsException(request.getEmail());
        User user=User.builder().fullName(request.getFullName()).email(request.getEmail())
            .password(passwordEncoder.encode(request.getPassword())).role(Role.USER).enabled(true).build();
        userRepository.save(user);
        return buildAuthResponse(user);
    }
    @Override @Transactional
    public AuthResponse login(LoginRequest request) {
        User user=userRepository.findByEmail(request.getEmail()).orElseThrow(InvalidCredentialsException::new);
        if(!user.isEnabled()) throw new InvalidCredentialsException();
        if(!passwordEncoder.matches(request.getPassword(),user.getPassword())) throw new InvalidCredentialsException();
        refreshTokenRepository.revokeAllUserTokens(user);
        return buildAuthResponse(user);
    }
    @Override @Transactional
    public AuthResponse refreshToken(String refreshTokenStr) {
        RefreshToken stored=refreshTokenRepository.findByToken(refreshTokenStr)
            .orElseThrow(()->new InvalidTokenException("Refresh token not found"));
        if(!stored.isValid()) throw new InvalidTokenException("Refresh token has expired or been revoked");
        if(!jwtUtil.isTokenValid(refreshTokenStr)) throw new InvalidTokenException("Refresh token is invalid");
        User user=stored.getUser();
        stored.setRevoked(true);
        refreshTokenRepository.save(stored);
        return buildAuthResponse(user);
    }
    @Override @Transactional
    public void logout(String refreshTokenStr) {
        refreshTokenRepository.findByToken(refreshTokenStr).ifPresent(t->{t.setRevoked(true);refreshTokenRepository.save(t);});
    }
    @Scheduled(cron="0 0 2 * * *") @Transactional
    public void cleanupExpiredTokens() {
        log.info("Cleaning up expired refresh tokens");
        refreshTokenRepository.deleteExpiredAndRevokedTokens();
    }
    private AuthResponse buildAuthResponse(User user) {
        String accessToken=jwtUtil.generateAccessToken(user);
        String refreshToken=jwtUtil.generateRefreshToken(user);
        RefreshToken tokenEntity=RefreshToken.builder().token(refreshToken).user(user)
            .revoked(false).expiresAt(LocalDateTime.now().plusSeconds(604800)).build();
        refreshTokenRepository.save(tokenEntity);
        return AuthResponse.builder().accessToken(accessToken).refreshToken(refreshToken)
            .tokenType("Bearer").expiresIn(jwtUtil.getAccessTokenExpirationSeconds())
            .role(user.getRole().name()).email(user.getEmail()).fullName(user.getFullName()).build();
    }
}
