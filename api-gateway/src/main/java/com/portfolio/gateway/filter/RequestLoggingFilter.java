package com.portfolio.gateway.filter;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.gateway.filter.GatewayFilter;
import org.springframework.cloud.gateway.filter.factory.AbstractGatewayFilterFactory;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import java.util.UUID;
@Component
public class RequestLoggingFilter extends AbstractGatewayFilterFactory<RequestLoggingFilter.Config> {
    private static final Logger log = LoggerFactory.getLogger(RequestLoggingFilter.class);
    public RequestLoggingFilter() { super(Config.class); }
    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            String correlationId = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
            ServerHttpRequest request = exchange.getRequest().mutate()
                .header("X-Correlation-Id", correlationId).build();
            long startTime = System.currentTimeMillis();
            log.info("[{}] --> {} {}", correlationId, request.getMethod(), request.getURI().getPath());
            return chain.filter(exchange.mutate().request(request).build())
                .doFinally(signal -> {
                    long duration = System.currentTimeMillis() - startTime;
                    int statusCode = exchange.getResponse().getStatusCode() != null ? exchange.getResponse().getStatusCode().value() : 0;
                    log.info("[{}] <-- {} {} | {}ms", correlationId, statusCode, request.getURI().getPath(), duration);
                });
        };
    }
    public static class Config {}
}
