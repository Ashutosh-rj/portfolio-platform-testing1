package com.portfolio.portfolioservice.controller;
import com.portfolio.portfolioservice.dto.request.SkillRequest;
import com.portfolio.portfolioservice.dto.response.ApiResponse;
import com.portfolio.portfolioservice.dto.response.SkillResponse;
import com.portfolio.portfolioservice.service.SkillService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;
@RestController @RequestMapping("/api/v1/portfolio/skills")
public class SkillController {
    private final SkillService skillService;
    public SkillController(SkillService s) { this.skillService=s; }
    @GetMapping public ResponseEntity<ApiResponse<List<SkillResponse>>> getAll() { return ResponseEntity.ok(ApiResponse.success("Skills fetched",skillService.getAll())); }
    @GetMapping("/grouped") public ResponseEntity<ApiResponse<Map<String,List<SkillResponse>>>> getGrouped() { return ResponseEntity.ok(ApiResponse.success("Skills grouped",skillService.getAllGroupedByCategory())); }
    @GetMapping("/{id}") public ResponseEntity<ApiResponse<SkillResponse>> getById(@PathVariable Long id) { return ResponseEntity.ok(ApiResponse.success("Skill fetched",skillService.getById(id))); }
    @PostMapping public ResponseEntity<ApiResponse<SkillResponse>> create(@Valid @RequestBody SkillRequest request) { return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Skill created",skillService.create(request))); }
    @PutMapping("/{id}") public ResponseEntity<ApiResponse<SkillResponse>> update(@PathVariable Long id,@Valid @RequestBody SkillRequest request) { return ResponseEntity.ok(ApiResponse.success("Skill updated",skillService.update(id,request))); }
    @DeleteMapping("/{id}") public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) { skillService.delete(id); return ResponseEntity.ok(ApiResponse.success("Skill deleted",null)); }
}
