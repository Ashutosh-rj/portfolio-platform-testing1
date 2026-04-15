package com.portfolio.gateway.util;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.ExpiredJwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.MalformedJwtException;
import io.jsonwebtoken.UnsupportedJwtException;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;
import java.util.Base64;
import java.util.Date;
@Component
public class JwtUtil {
    private static final Logger log = LoggerFactory.getLogger(JwtUtil.class);
    private final SecretKey secretKey;
    public JwtUtil(@Value("${jwt.secret}") String secret) {
        this.secretKey = Keys.hmacShaKeyFor(Base64.getDecoder().decode(secret));
    }
    public Claims validateAndExtractClaims(String token) {
        try {
            return Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload();
        } catch (ExpiredJwtException ex) { throw new RuntimeException("TOKEN_EXPIRED"); }
          catch (SignatureException ex)  { throw new RuntimeException("TOKEN_INVALID_SIGNATURE"); }
          catch (MalformedJwtException ex){ throw new RuntimeException("TOKEN_MALFORMED"); }
          catch (UnsupportedJwtException ex){ throw new RuntimeException("TOKEN_UNSUPPORTED"); }
    }
    public String extractUserId(Claims c)  { return c.getSubject(); }
    public String extractRole(Claims c)    { return c.get("role",  String.class); }
    public String extractEmail(Claims c)   { return c.get("email", String.class); }
    public boolean isTokenExpired(Claims c){ return c.getExpiration().before(new Date()); }
}
