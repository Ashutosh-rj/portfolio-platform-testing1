package com.portfolio.portfolioservice.service.impl;
import com.portfolio.portfolioservice.dto.request.SkillRequest;
import com.portfolio.portfolioservice.dto.response.SkillResponse;
import com.portfolio.portfolioservice.entity.Skill;
import com.portfolio.portfolioservice.exception.custom.ResourceNotFoundException;
import com.portfolio.portfolioservice.repository.SkillRepository;
import com.portfolio.portfolioservice.service.SkillService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
@Service
public class SkillServiceImpl implements SkillService {
    private final SkillRepository skillRepository;
    public SkillServiceImpl(SkillRepository r) { this.skillRepository=r; }
    @Override @Transactional
    public SkillResponse create(SkillRequest request) { return mapToResponse(skillRepository.save(mapToEntity(new Skill(),request))); }
    @Override @Transactional(readOnly=true)
    public SkillResponse getById(Long id) { return skillRepository.findById(id).map(this::mapToResponse).orElseThrow(()->new ResourceNotFoundException("Skill",id)); }
    @Override @Transactional(readOnly=true)
    public List<SkillResponse> getAll() { return skillRepository.findAllByOrderByCategoryAscDisplayOrderAsc().stream().map(this::mapToResponse).toList(); }
    @Override @Transactional(readOnly=true)
    public Map<String,List<SkillResponse>> getAllGroupedByCategory() {
        return skillRepository.findAllByOrderByCategoryAscDisplayOrderAsc().stream()
            .map(this::mapToResponse).collect(Collectors.groupingBy(SkillResponse::getCategory));
    }
    @Override @Transactional
    public SkillResponse update(Long id,SkillRequest request) {
        Skill s=skillRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("Skill",id));
        return mapToResponse(skillRepository.save(mapToEntity(s,request)));
    }
    @Override @Transactional
    public void delete(Long id) { if(!skillRepository.existsById(id)) throw new ResourceNotFoundException("Skill",id); skillRepository.deleteById(id); }
    private Skill mapToEntity(Skill s,SkillRequest r) {
        s.setName(r.getName()); s.setCategory(r.getCategory()); s.setLevel(r.getLevel());
        s.setProficiencyPercent(r.getProficiencyPercent()!=null?r.getProficiencyPercent():0);
        s.setIconUrl(r.getIconUrl()); s.setDisplayOrder(r.getDisplayOrder()!=null?r.getDisplayOrder():0); return s;
    }
    private SkillResponse mapToResponse(Skill s) {
        return SkillResponse.builder().id(s.getId()).name(s.getName()).category(s.getCategory())
            .level(s.getLevel()).proficiencyPercent(s.getProficiencyPercent()).iconUrl(s.getIconUrl())
            .displayOrder(s.getDisplayOrder()).build();
    }
}
