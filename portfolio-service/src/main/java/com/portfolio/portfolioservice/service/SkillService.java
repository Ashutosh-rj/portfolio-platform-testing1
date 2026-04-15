package com.portfolio.portfolioservice.service;
import com.portfolio.portfolioservice.dto.request.SkillRequest;
import com.portfolio.portfolioservice.dto.response.SkillResponse;
import java.util.List;
import java.util.Map;
public interface SkillService {
    SkillResponse create(SkillRequest request);
    SkillResponse getById(Long id);
    List<SkillResponse> getAll();
    Map<String,List<SkillResponse>> getAllGroupedByCategory();
    SkillResponse update(Long id, SkillRequest request);
    void delete(Long id);
}
