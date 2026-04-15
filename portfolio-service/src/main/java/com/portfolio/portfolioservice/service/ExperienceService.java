package com.portfolio.portfolioservice.service;
import com.portfolio.portfolioservice.dto.request.ExperienceRequest;
import com.portfolio.portfolioservice.dto.response.ExperienceResponse;
import java.util.List;
public interface ExperienceService {
    ExperienceResponse create(ExperienceRequest request);
    ExperienceResponse getById(Long id);
    List<ExperienceResponse> getAll();
    ExperienceResponse update(Long id, ExperienceRequest request);
    void delete(Long id);
}
