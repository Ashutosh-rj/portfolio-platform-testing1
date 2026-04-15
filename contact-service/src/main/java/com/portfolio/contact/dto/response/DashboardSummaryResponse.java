package com.portfolio.contact.dto.response;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
@Data @Builder @JsonInclude(JsonInclude.Include.NON_NULL)
public class DashboardSummaryResponse {
    private long unreadMessages;
    private long totalMessages;
    private long totalProjects;
    private long featuredProjects;
    private long totalSkills;
    private long totalExperiences;
    private long totalAchievements;
    private boolean portfolioServiceReachable;
    private String portfolioServiceStatus;
    @Builder.Default private LocalDateTime generatedAt=LocalDateTime.now();
}
