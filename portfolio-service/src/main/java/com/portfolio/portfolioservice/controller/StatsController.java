package com.portfolio.portfolioservice.controller;
import com.portfolio.portfolioservice.dto.response.ApiResponse;
import com.portfolio.portfolioservice.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/v1/portfolio/stats")
public class StatsController {
    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final ExperienceRepository experienceRepository;
    private final AchievementRepository achievementRepository;
    public StatsController(ProjectRepository pr,SkillRepository sr,ExperienceRepository er,AchievementRepository ar) {
        this.projectRepository=pr; this.skillRepository=sr; this.experienceRepository=er; this.achievementRepository=ar;
    }
    @GetMapping
    public ResponseEntity<ApiResponse<Map<String,Long>>> getStats() {
        Map<String,Long> stats=Map.of(
            "totalProjects",projectRepository.count(),
            "totalSkills",skillRepository.count(),
            "totalExperiences",experienceRepository.count(),
            "totalAchievements",achievementRepository.count(),
            "featuredProjects",(long)projectRepository.findByFeaturedTrueOrderByDisplayOrderAsc().size()
        );
        return ResponseEntity.ok(ApiResponse.success("Portfolio stats fetched",stats));
    }
}
