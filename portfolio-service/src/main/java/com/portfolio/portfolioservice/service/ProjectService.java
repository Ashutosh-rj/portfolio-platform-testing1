package com.portfolio.portfolioservice.service;
import com.portfolio.portfolioservice.dto.request.ProjectRequest;
import com.portfolio.portfolioservice.dto.response.ProjectResponse;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.List;
public interface ProjectService {
    ProjectResponse create(ProjectRequest request);
    ProjectResponse getById(Long id);
    Page<ProjectResponse> getAll(Pageable pageable);
    Page<ProjectResponse> getByStatus(ProjectStatus status, Pageable pageable);
    List<ProjectResponse> getFeatured();
    Page<ProjectResponse> search(String keyword, Pageable pageable);
    ProjectResponse update(Long id, ProjectRequest request);
    void delete(Long id);
}
