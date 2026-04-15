package com.portfolio.portfolioservice.dto.response;
import com.portfolio.portfolioservice.enums.AchievementType;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;
@Data @Builder
public class AchievementResponse {
    private Long id;
    private String title;
    private String description;
    private AchievementType type;
    private String platform;
    private Integer metricValue;
    private String metricLabel;
    private String profileUrl;
    private LocalDate achievedDate;
    private boolean featured;
    private Integer displayOrder;
}
