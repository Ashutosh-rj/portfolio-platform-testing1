package com.portfolio.portfolioservice.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
import java.time.LocalDate;
@Data
public class ExperienceRequest {
    @NotBlank(message="Company name is required") private String company;
    @NotBlank(message="Role is required") private String role;
    @NotBlank(message="Location is required") private String location;
    @NotBlank(message="Description is required") private String description;
    private String responsibilities;
    private String techUsed;
    @NotNull(message="Start date is required") private LocalDate startDate;
    private LocalDate endDate;
    private boolean current;
    private String companyLogoUrl;
    private Integer displayOrder;
}
