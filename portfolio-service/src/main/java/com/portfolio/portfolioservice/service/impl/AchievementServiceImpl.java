package com.portfolio.portfolioservice.service.impl;
import com.portfolio.portfolioservice.dto.request.AchievementRequest;
import com.portfolio.portfolioservice.dto.response.AchievementResponse;
import com.portfolio.portfolioservice.entity.Achievement;
import com.portfolio.portfolioservice.enums.AchievementType;
import com.portfolio.portfolioservice.exception.custom.ResourceNotFoundException;
import com.portfolio.portfolioservice.repository.AchievementRepository;
import com.portfolio.portfolioservice.service.AchievementService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
@Service
public class AchievementServiceImpl implements AchievementService {
    private final AchievementRepository achievementRepository;
    public AchievementServiceImpl(AchievementRepository r) { this.achievementRepository=r; }
    @Override @Transactional
    public AchievementResponse create(AchievementRequest request) { return mapToResponse(achievementRepository.save(mapToEntity(new Achievement(),request))); }
    @Override @Transactional(readOnly=true)
    public AchievementResponse getById(Long id) { return achievementRepository.findById(id).map(this::mapToResponse).orElseThrow(()->new ResourceNotFoundException("Achievement",id)); }
    @Override @Transactional(readOnly=true)
    public List<AchievementResponse> getAll() { return achievementRepository.findAllByOrderByDisplayOrderAsc().stream().map(this::mapToResponse).toList(); }
    @Override @Transactional(readOnly=true)
    public List<AchievementResponse> getByType(AchievementType type) { return achievementRepository.findByType(type).stream().map(this::mapToResponse).toList(); }
    @Override @Transactional(readOnly=true)
    public List<AchievementResponse> getFeatured() { return achievementRepository.findByFeaturedTrueOrderByDisplayOrderAsc().stream().map(this::mapToResponse).toList(); }
    @Override @Transactional
    public AchievementResponse update(Long id,AchievementRequest request) {
        Achievement a=achievementRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("Achievement",id));
        return mapToResponse(achievementRepository.save(mapToEntity(a,request)));
    }
    @Override @Transactional
    public void delete(Long id) { if(!achievementRepository.existsById(id)) throw new ResourceNotFoundException("Achievement",id); achievementRepository.deleteById(id); }
    private Achievement mapToEntity(Achievement a,AchievementRequest r) {
        a.setTitle(r.getTitle()); a.setDescription(r.getDescription()); a.setType(r.getType());
        a.setPlatform(r.getPlatform()); a.setMetricValue(r.getMetricValue()); a.setMetricLabel(r.getMetricLabel());
        a.setProfileUrl(r.getProfileUrl()); a.setAchievedDate(r.getAchievedDate()); a.setFeatured(r.isFeatured());
        a.setDisplayOrder(r.getDisplayOrder()!=null?r.getDisplayOrder():0); return a;
    }
    private AchievementResponse mapToResponse(Achievement a) {
        return AchievementResponse.builder().id(a.getId()).title(a.getTitle()).description(a.getDescription())
            .type(a.getType()).platform(a.getPlatform()).metricValue(a.getMetricValue())
            .metricLabel(a.getMetricLabel()).profileUrl(a.getProfileUrl()).achievedDate(a.getAchievedDate())
            .featured(a.isFeatured()).displayOrder(a.getDisplayOrder()).build();
    }
}
