package com.portfolio.portfolioservice.service.impl;
import com.portfolio.portfolioservice.dto.request.ProjectRequest;
import com.portfolio.portfolioservice.dto.response.ProjectResponse;
import com.portfolio.portfolioservice.entity.Project;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import com.portfolio.portfolioservice.exception.custom.ResourceNotFoundException;
import com.portfolio.portfolioservice.repository.ProjectRepository;
import com.portfolio.portfolioservice.service.ProjectService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
@Service
public class ProjectServiceImpl implements ProjectService {
    private static final Logger log=LoggerFactory.getLogger(ProjectServiceImpl.class);
    private final ProjectRepository projectRepository;
    public ProjectServiceImpl(ProjectRepository r) { this.projectRepository=r; }
    @Override @Transactional
    public ProjectResponse create(ProjectRequest request) {
        Project saved=projectRepository.save(mapToEntity(new Project(),request));
        log.info("Project created with id: {}",saved.getId());
        return mapToResponse(saved);
    }
    @Override @Transactional(readOnly=true)
    public ProjectResponse getById(Long id) {
        return projectRepository.findById(id).map(this::mapToResponse)
            .orElseThrow(()->new ResourceNotFoundException("Project",id));
    }
    @Override @Transactional(readOnly=true)
    public Page<ProjectResponse> getAll(Pageable pageable) { return projectRepository.findAll(pageable).map(this::mapToResponse); }
    @Override @Transactional(readOnly=true)
    public Page<ProjectResponse> getByStatus(ProjectStatus status,Pageable pageable) { return projectRepository.findByStatus(status,pageable).map(this::mapToResponse); }
    @Override @Transactional(readOnly=true)
    public List<ProjectResponse> getFeatured() { return projectRepository.findByFeaturedTrueOrderByDisplayOrderAsc().stream().map(this::mapToResponse).toList(); }
    @Override @Transactional(readOnly=true)
    public Page<ProjectResponse> search(String keyword,Pageable pageable) { return projectRepository.searchByKeyword(keyword,pageable).map(this::mapToResponse); }
    @Override @Transactional
    public ProjectResponse update(Long id,ProjectRequest request) {
        Project p=projectRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("Project",id));
        return mapToResponse(projectRepository.save(mapToEntity(p,request)));
    }
    @Override @Transactional
    public void delete(Long id) {
        if(!projectRepository.existsById(id)) throw new ResourceNotFoundException("Project",id);
        projectRepository.deleteById(id);
    }
    private Project mapToEntity(Project p,ProjectRequest r) {
        p.setTitle(r.getTitle()); p.setDescription(r.getDescription()); p.setSummary(r.getSummary());
        p.setStatus(r.getStatus()); p.setTechStack(r.getTechStack()); p.setGithubUrl(r.getGithubUrl());
        p.setLiveUrl(r.getLiveUrl()); p.setHighlights(r.getHighlights()); p.setStartDate(r.getStartDate());
        p.setEndDate(r.getEndDate()); p.setFeatured(r.isFeatured());
        p.setDisplayOrder(r.getDisplayOrder()!=null?r.getDisplayOrder():0);
        return p;
    }
    private ProjectResponse mapToResponse(Project p) {
        return ProjectResponse.builder().id(p.getId()).title(p.getTitle()).description(p.getDescription())
            .summary(p.getSummary()).status(p.getStatus()).techStack(parseCsv(p.getTechStack()))
            .githubUrl(p.getGithubUrl()).liveUrl(p.getLiveUrl()).highlights(parseNewlines(p.getHighlights()))
            .startDate(p.getStartDate()).endDate(p.getEndDate()).featured(p.isFeatured())
            .displayOrder(p.getDisplayOrder()).createdAt(p.getCreatedAt()).updatedAt(p.getUpdatedAt()).build();
    }
    private List<String> parseCsv(String v) {
        if(v==null||v.isBlank()) return Collections.emptyList();
        return Arrays.stream(v.split(",")).map(String::trim).filter(s->!s.isEmpty()).toList();
    }
    private List<String> parseNewlines(String v) {
        if(v==null||v.isBlank()) return Collections.emptyList();
        return Arrays.stream(v.split("\n")).map(String::trim).filter(s->!s.isEmpty()).toList();
    }
}
