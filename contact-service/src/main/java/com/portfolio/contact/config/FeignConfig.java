package com.portfolio.contact.config;
import feign.Logger;
import feign.Request;
import feign.RequestInterceptor;
import org.slf4j.MDC;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.util.concurrent.TimeUnit;
@Configuration
public class FeignConfig {
    @Bean
    public RequestInterceptor correlationIdInterceptor() {
        return requestTemplate -> {
            String correlationId=MDC.get("correlationId");
            if(correlationId!=null) requestTemplate.header("X-Correlation-Id",correlationId);
            requestTemplate.header("X-Internal-Call","true");
        };
    }
    @Bean
    public Request.Options feignRequestOptions() { return new Request.Options(2,TimeUnit.SECONDS,5,TimeUnit.SECONDS,true); }
    @Bean
    public Logger.Level feignLoggerLevel() { return Logger.Level.FULL; }
}
