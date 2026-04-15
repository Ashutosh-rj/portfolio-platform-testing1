package com.portfolio.contact.fallback;
import com.portfolio.contact.client.PortfolioFeignClient;
import com.portfolio.contact.dto.response.PortfolioStatsResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import java.util.Map;
@Component
public class PortfolioFeignClientFallback implements PortfolioFeignClient {
    private static final Logger log=LoggerFactory.getLogger(PortfolioFeignClientFallback.class);
    @Override
    public PortfolioStatsResponse getPortfolioStats() {
        log.warn("Portfolio Service is unreachable — returning fallback stats");
        PortfolioStatsResponse fallback=new PortfolioStatsResponse();
        fallback.setSuccess(false);
        fallback.setMessage("Portfolio service unavailable");
        fallback.setData(Map.of("totalProjects",0L,"totalSkills",0L,"totalExperiences",0L,"totalAchievements",0L,"featuredProjects",0L));
        return fallback;
    }
}
