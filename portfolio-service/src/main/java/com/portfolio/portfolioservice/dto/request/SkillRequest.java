package com.portfolio.portfolioservice.dto.request;
import com.portfolio.portfolioservice.enums.SkillLevel;
import jakarta.validation.constraints.*;
import lombok.Data;
@Data
public class SkillRequest {
    @NotBlank(message="Skill name is required") @Size(max=100) private String name;
    @NotBlank(message="Category is required") @Size(max=100) private String category;
    @NotNull(message="Skill level is required") private SkillLevel level;
    @Min(0) @Max(100) private Integer proficiencyPercent;
    private String iconUrl;
    private Integer displayOrder;
}
