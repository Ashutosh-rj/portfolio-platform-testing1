package com.portfolio.portfolioservice.dto.response;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
@Data @Builder
public class ProjectResponse {
    private Long id;
    private String title;
    private String description;
    private String summary;
    private ProjectStatus status;
    private List<String> techStack;
    private String githubUrl;
    private String liveUrl;
    private List<String> highlights;
    private LocalDate startDate;
    private LocalDate endDate;
    private boolean featured;
    private Integer displayOrder;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
