package com.portfolio.portfolioservice.dto.response;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;
@Data @Builder
public class ExperienceResponse {
    private Long id;
    private String company;
    private String role;
    private String location;
    private String description;
    private List<String> responsibilities;
    private String techUsed;
    private LocalDate startDate;
    private LocalDate endDate;
    private boolean current;
    private String companyLogoUrl;
    private Integer displayOrder;
}
