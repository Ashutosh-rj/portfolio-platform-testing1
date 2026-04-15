package com.portfolio.auth.util;
import com.portfolio.auth.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
@Component
public class JwtUtil {
    private final SecretKey secretKey;
    private final long accessTokenExpiration;
    private final long refreshTokenExpiration;
    public JwtUtil(@Value("${jwt.secret}") String secret,
                   @Value("${jwt.access-token-expiration}") long access,
                   @Value("${jwt.refresh-token-expiration}") long refresh) {
        this.secretKey=Keys.hmacShaKeyFor(Base64.getDecoder().decode(secret));
        this.accessTokenExpiration=access;
        this.refreshTokenExpiration=refresh;
    }
    public String generateAccessToken(User user) {
        Map<String,Object> claims=new HashMap<>();
        claims.put("role",user.getRole().name());
        claims.put("email",user.getEmail());
        claims.put("name",user.getFullName());
        return Jwts.builder().claims(claims).subject(String.valueOf(user.getId()))
            .issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+accessTokenExpiration))
            .signWith(secretKey).compact();
    }
    public String generateRefreshToken(User user) {
        return Jwts.builder().subject(String.valueOf(user.getId()))
            .issuedAt(new Date()).expiration(new Date(System.currentTimeMillis()+refreshTokenExpiration))
            .signWith(secretKey).compact();
    }
    public Claims extractAllClaims(String token) {
        return Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload();
    }
    public String extractUserId(String token) { return extractAllClaims(token).getSubject(); }
    public boolean isTokenExpired(String token) { return extractAllClaims(token).getExpiration().before(new Date()); }
    public boolean isTokenValid(String token) { try { return !isTokenExpired(token); } catch(Exception e){return false;} }
    public long getAccessTokenExpirationSeconds() { return accessTokenExpiration/1000; }
}
