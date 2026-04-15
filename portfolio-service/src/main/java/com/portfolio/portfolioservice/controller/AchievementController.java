package com.portfolio.portfolioservice.controller;
import com.portfolio.portfolioservice.dto.request.AchievementRequest;
import com.portfolio.portfolioservice.dto.response.ApiResponse;
import com.portfolio.portfolioservice.dto.response.AchievementResponse;
import com.portfolio.portfolioservice.enums.AchievementType;
import com.portfolio.portfolioservice.service.AchievementService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/v1/portfolio/achievements")
public class AchievementController {
    private final AchievementService achievementService;
    public AchievementController(AchievementService s) { this.achievementService=s; }
    @GetMapping public ResponseEntity<ApiResponse<List<AchievementResponse>>> getAll() { return ResponseEntity.ok(ApiResponse.success("Achievements fetched",achievementService.getAll())); }
    @GetMapping("/featured") public ResponseEntity<ApiResponse<List<AchievementResponse>>> getFeatured() { return ResponseEntity.ok(ApiResponse.success("Featured achievements fetched",achievementService.getFeatured())); }
    @GetMapping("/type/{type}") public ResponseEntity<ApiResponse<List<AchievementResponse>>> getByType(@PathVariable AchievementType type) { return ResponseEntity.ok(ApiResponse.success("Achievements by type fetched",achievementService.getByType(type))); }
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<AchievementResponse>> getById(@PathVariable Long id) { return ResponseEntity.ok(ApiResponse.success("Achievement fetched",achievementService.getById(id))); }
    @PostMapping public ResponseEntity<ApiResponse<AchievementResponse>> create(@Valid @RequestBody AchievementRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Achievement created",achievementService.create(request))); }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<AchievementResponse>> update(@PathVariable Long id,@Valid @RequestBody AchievementRequest request) { return ResponseEntity.ok(ApiResponse.success("Achievement updated",achievementService.update(id,request))); }
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) { achievementService.delete(id); return ResponseEntity.ok(ApiResponse.success("Achievement deleted",null)); }
}
