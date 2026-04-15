package com.portfolio.gateway.filter;
import com.portfolio.gateway.util.JwtUtil;
import io.jsonwebtoken.Claims;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;
import java.nio.charset.StandardCharsets;
@Component
public class JwtAuthenticationFilter extends AbstractGatewayFilterFactory<JwtAuthenticationFilter.Config> {
    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);
    private final JwtUtil jwtUtil;
    public JwtAuthenticationFilter(JwtUtil jwtUtil) { super(Config.class); this.jwtUtil = jwtUtil; }
    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            ServerHttpRequest request = exchange.getRequest();
            String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
            if (authHeader == null || !authHeader.startsWith("Bearer "))
                return errorResponse(exchange, HttpStatus.UNAUTHORIZED, "Missing or invalid Authorization header");
            String token = authHeader.substring(7);
            Claims claims;
            try { claims = jwtUtil.validateAndExtractClaims(token); }
            catch (RuntimeException ex) {
                return errorResponse(exchange, HttpStatus.UNAUTHORIZED,
                    "TOKEN_EXPIRED".equals(ex.getMessage()) ? "Token has expired" : "Invalid token");
            }
            ServerHttpRequest mutatedRequest = request.mutate()
                .header("X-User-Id",    jwtUtil.extractUserId(claims))
                .header("X-User-Role",  jwtUtil.extractRole(claims))
                .header("X-User-Email", jwtUtil.extractEmail(claims))
                .headers(h -> h.remove(HttpHeaders.AUTHORIZATION))
                .build();
            return chain.filter(exchange.mutate().request(mutatedRequest).build());
        };
    }
    private Mono<Void> errorResponse(ServerWebExchange exchange, HttpStatus status, String message) {
        ServerHttpResponse response = exchange.getResponse();
        response.setStatusCode(status);
        response.getHeaders().setContentType(MediaType.APPLICATION_JSON);
        String body = "{\"status\":" + status.value() + ",\"error\":\"" + status.getReasonPhrase() + "\",\"message\":\"" + message + "\"}";
        byte[] bytes = body.getBytes(StandardCharsets.UTF_8);
        return response.writeWith(Mono.just(response.bufferFactory().wrap(bytes)));
    }
    public static class Config {}
}
