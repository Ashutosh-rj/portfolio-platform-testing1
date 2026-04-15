package com.portfolio.portfolioservice.dto.request;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
@Data
public class ProjectRequest {
    @NotBlank(message="Title is required") @Size(max=150) private String title;
    @NotBlank(message="Description is required") private String description;
    @Size(max=300) private String summary;
    @NotNull(message="Status is required") private ProjectStatus status;
    @Size(max=500) private String techStack;
    @Size(max=500) private String githubUrl;
    @Size(max=500) private String liveUrl;
    private String highlights;
    private LocalDate startDate;
    private LocalDate endDate;
    private boolean featured;
    private Integer displayOrder;
}
