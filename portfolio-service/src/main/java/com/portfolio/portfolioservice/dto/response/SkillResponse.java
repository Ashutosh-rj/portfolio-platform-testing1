package com.portfolio.portfolioservice.dto.response;
import com.portfolio.portfolioservice.enums.SkillLevel;
import lombok.Builder;
import lombok.Data;
@Data @Builder
public class SkillResponse {
    private Long id;
    private String name;
    private String category;
    private SkillLevel level;
    private Integer proficiencyPercent;
    private String iconUrl;
    private Integer displayOrder;
}
