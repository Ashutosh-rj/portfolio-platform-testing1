package com.portfolio.portfolioservice.controller;
import com.portfolio.portfolioservice.dto.request.ExperienceRequest;
import com.portfolio.portfolioservice.dto.response.ApiResponse;
import com.portfolio.portfolioservice.dto.response.ExperienceResponse;
import com.portfolio.portfolioservice.service.ExperienceService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/v1/portfolio/experiences")
public class ExperienceController {
    private final ExperienceService experienceService;
    public ExperienceController(ExperienceService s) { this.experienceService=s; }
    @GetMapping public ResponseEntity<ApiResponse<List<ExperienceResponse>>> getAll() { return ResponseEntity.ok(ApiResponse.success("Experiences fetched",experienceService.getAll())); }
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<ExperienceResponse>> getById(@PathVariable Long id) { return ResponseEntity.ok(ApiResponse.success("Experience fetched",experienceService.getById(id))); }
    @PostMapping public ResponseEntity<ApiResponse<ExperienceResponse>> create(@Valid @RequestBody ExperienceRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Experience created",experienceService.create(request))); }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<ExperienceResponse>> update(@PathVariable Long id,@Valid @RequestBody ExperienceRequest request) { return ResponseEntity.ok(ApiResponse.success("Experience updated",experienceService.update(id,request))); }
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) { experienceService.delete(id); return ResponseEntity.ok(ApiResponse.success("Experience deleted",null)); }
}
