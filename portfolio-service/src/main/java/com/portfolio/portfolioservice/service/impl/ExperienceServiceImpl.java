package com.portfolio.portfolioservice.service.impl;
import com.portfolio.portfolioservice.dto.request.ExperienceRequest;
import com.portfolio.portfolioservice.dto.response.ExperienceResponse;
import com.portfolio.portfolioservice.entity.Experience;
import com.portfolio.portfolioservice.exception.custom.ResourceNotFoundException;
import com.portfolio.portfolioservice.repository.ExperienceRepository;
import com.portfolio.portfolioservice.service.ExperienceService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
@Service
public class ExperienceServiceImpl implements ExperienceService {
    private final ExperienceRepository experienceRepository;
    public ExperienceServiceImpl(ExperienceRepository r) { this.experienceRepository=r; }
    @Override @Transactional
    public ExperienceResponse create(ExperienceRequest request) { return mapToResponse(experienceRepository.save(mapToEntity(new Experience(),request))); }
    @Override @Transactional(readOnly=true)
    public ExperienceResponse getById(Long id) { return experienceRepository.findById(id).map(this::mapToResponse).orElseThrow(()->new ResourceNotFoundException("Experience",id)); }
    @Override @Transactional(readOnly=true)
    public List<ExperienceResponse> getAll() { return experienceRepository.findAllByOrderByDisplayOrderAsc().stream().map(this::mapToResponse).toList(); }
    @Override @Transactional
    public ExperienceResponse update(Long id,ExperienceRequest request) {
        Experience e=experienceRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("Experience",id));
        return mapToResponse(experienceRepository.save(mapToEntity(e,request)));
    }
    @Override @Transactional
    public void delete(Long id) { if(!experienceRepository.existsById(id)) throw new ResourceNotFoundException("Experience",id); experienceRepository.deleteById(id); }
    private Experience mapToEntity(Experience e,ExperienceRequest r) {
        e.setCompany(r.getCompany()); e.setRole(r.getRole()); e.setLocation(r.getLocation());
        e.setDescription(r.getDescription()); e.setResponsibilities(r.getResponsibilities());
        e.setTechUsed(r.getTechUsed()); e.setStartDate(r.getStartDate()); e.setEndDate(r.getEndDate());
        e.setCurrent(r.isCurrent()); e.setCompanyLogoUrl(r.getCompanyLogoUrl());
        e.setDisplayOrder(r.getDisplayOrder()!=null?r.getDisplayOrder():0); return e;
    }
    private ExperienceResponse mapToResponse(Experience e) {
        return ExperienceResponse.builder().id(e.getId()).company(e.getCompany()).role(e.getRole())
            .location(e.getLocation()).description(e.getDescription()).responsibilities(parseNewlines(e.getResponsibilities()))
            .techUsed(e.getTechUsed()).startDate(e.getStartDate()).endDate(e.getEndDate())
            .current(e.isCurrent()).companyLogoUrl(e.getCompanyLogoUrl()).displayOrder(e.getDisplayOrder()).build();
    }
    private List<String> parseNewlines(String v) {
        if(v==null||v.isBlank()) return Collections.emptyList();
        return Arrays.stream(v.split("\n")).map(String::trim).filter(s->!s.isEmpty()).toList();
    }
}
