package com.portfolio.contact.client;
import com.portfolio.contact.config.FeignConfig;
import com.portfolio.contact.dto.response.PortfolioStatsResponse;
import com.portfolio.contact.fallback.PortfolioFeignClientFallback;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
@FeignClient(name="portfolio-service",configuration=FeignConfig.class,fallback=PortfolioFeignClientFallback.class)
public interface PortfolioFeignClient {
    @GetMapping("/api/v1/portfolio/stats")
    PortfolioStatsResponse getPortfolioStats();
}
