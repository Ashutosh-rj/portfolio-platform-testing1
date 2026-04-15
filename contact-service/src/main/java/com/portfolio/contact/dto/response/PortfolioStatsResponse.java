package com.portfolio.contact.dto.response;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;
import java.util.Map;
@Data @JsonIgnoreProperties(ignoreUnknown=true)
public class PortfolioStatsResponse {
    private boolean success;
    private String message;
    private Map<String,Long> data;
    public long getTotalProjects()     { return data!=null?data.getOrDefault("totalProjects",0L):0L; }
    public long getTotalSkills()       { return data!=null?data.getOrDefault("totalSkills",0L):0L; }
    public long getTotalExperiences()  { return data!=null?data.getOrDefault("totalExperiences",0L):0L; }
    public long getTotalAchievements() { return data!=null?data.getOrDefault("totalAchievements",0L):0L; }
    public long getFeaturedProjects()  { return data!=null?data.getOrDefault("featuredProjects",0L):0L; }
}
