package com.portfolio.portfolioservice.dto.request;
import com.portfolio.portfolioservice.enums.AchievementType;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
@Data
public class AchievementRequest {
    @NotBlank(message="Title is required") private String title;
    @NotBlank(message="Description is required") private String description;
    @NotNull(message="Achievement type is required") private AchievementType type;
    private String platform;
    private Integer metricValue;
    private String metricLabel;
    private String profileUrl;
    private LocalDate achievedDate;
    private boolean featured;
    private Integer displayOrder;
}
