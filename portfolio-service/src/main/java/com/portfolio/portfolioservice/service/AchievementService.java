package com.portfolio.portfolioservice.service;
import com.portfolio.portfolioservice.dto.request.AchievementRequest;
import com.portfolio.portfolioservice.dto.response.AchievementResponse;
import com.portfolio.portfolioservice.enums.AchievementType;
import java.util.List;
public interface AchievementService {
    AchievementResponse create(AchievementRequest request);
    AchievementResponse getById(Long id);
    List<AchievementResponse> getAll();
    List<AchievementResponse> getByType(AchievementType type);
    List<AchievementResponse> getFeatured();
    AchievementResponse update(Long id, AchievementRequest request);
    void delete(Long id);
}
