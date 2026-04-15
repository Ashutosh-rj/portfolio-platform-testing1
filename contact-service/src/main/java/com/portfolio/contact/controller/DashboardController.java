package com.portfolio.contact.controller;
import com.portfolio.contact.client.PortfolioFeignClient;
import com.portfolio.contact.dto.response.ApiResponse;
import com.portfolio.contact.dto.response.DashboardSummaryResponse;
import com.portfolio.contact.dto.response.PortfolioStatsResponse;
import com.portfolio.contact.enums.MessageStatus;
import com.portfolio.contact.repository.ContactRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/v1/contact/admin/dashboard")
public class DashboardController {
    private static final Logger log=LoggerFactory.getLogger(DashboardController.class);
    private final ContactRepository contactRepository;
    private final PortfolioFeignClient portfolioFeignClient;
    public DashboardController(ContactRepository cr,PortfolioFeignClient pfc) {
        this.contactRepository=cr; this.portfolioFeignClient=pfc;
    }
    @GetMapping("/summary")
    public ResponseEntity<ApiResponse<DashboardSummaryResponse>> getSummary() {
        long unreadMessages=contactRepository.countByStatusAndSpamFalse(MessageStatus.UNREAD);
        long totalMessages=contactRepository.findBySpamFalseOrderByCreatedAtDesc(PageRequest.of(0,1)).getTotalElements();
        PortfolioStatsResponse portfolioStats;
        boolean portfolioReachable;
        try {
            portfolioStats=portfolioFeignClient.getPortfolioStats();
            portfolioReachable=portfolioStats.isSuccess();
        } catch(Exception ex) {
            log.error("Error calling portfolio-service: {}",ex.getMessage());
            portfolioStats=new PortfolioStatsResponse();
            portfolioReachable=false;
        }
        DashboardSummaryResponse summary=DashboardSummaryResponse.builder()
            .unreadMessages(unreadMessages).totalMessages(totalMessages)
            .totalProjects(portfolioStats.getTotalProjects()).featuredProjects(portfolioStats.getFeaturedProjects())
            .totalSkills(portfolioStats.getTotalSkills()).totalExperiences(portfolioStats.getTotalExperiences())
            .totalAchievements(portfolioStats.getTotalAchievements())
            .portfolioServiceReachable(portfolioReachable)
            .portfolioServiceStatus(portfolioReachable?"UP":"DEGRADED").build();
        return ResponseEntity.ok(ApiResponse.success("Dashboard summary fetched",summary));
    }
}
