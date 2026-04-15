package com.portfolio.portfolioservice.controller;
import com.portfolio.portfolioservice.dto.request.ProjectRequest;
import com.portfolio.portfolioservice.dto.response.ApiResponse;
import com.portfolio.portfolioservice.dto.response.ProjectResponse;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import com.portfolio.portfolioservice.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/v1/portfolio/projects")
public class ProjectController {
    private final ProjectService projectService;
    public ProjectController(ProjectService s) { this.projectService=s; }
    @GetMapping
    public ResponseEntity<ApiResponse<Page<ProjectResponse>>> getAll(
        @RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="10") int size,
        @RequestParam(defaultValue="displayOrder") String sortBy, @RequestParam(defaultValue="asc") String sortDir) {
        Sort sort=sortDir.equalsIgnoreCase("desc")?Sort.by(sortBy).descending():Sort.by(sortBy).ascending();
        return ResponseEntity.ok(ApiResponse.success("Projects fetched",projectService.getAll(PageRequest.of(page,size,sort))));
    }
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Project fetched",projectService.getById(id)));
    }
    @GetMapping("/featured")
    public ResponseEntity<ApiResponse<List<ProjectResponse>>> getFeatured() {
        return ResponseEntity.ok(ApiResponse.success("Featured projects fetched",projectService.getFeatured()));
    }
    @GetMapping("/status/{status}")
    public ResponseEntity<ApiResponse<Page<ProjectResponse>>> getByStatus(@PathVariable ProjectStatus status,
        @RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Projects by status fetched",
            projectService.getByStatus(status,PageRequest.of(page,size,Sort.by("displayOrder")))));
    }
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<Page<ProjectResponse>>> search(@RequestParam String keyword,
        @RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="10") int size) {
        return ResponseEntity.ok(ApiResponse.success("Search results",projectService.search(keyword,PageRequest.of(page,size))));
    }
    @PostMapping
    public ResponseEntity<ApiResponse<ProjectResponse>> create(@Valid @RequestBody ProjectRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Project created",projectService.create(request)));
    }
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProjectResponse>> update(@PathVariable Long id,@Valid @RequestBody ProjectRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Project updated",projectService.update(id,request)));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        projectService.delete(id);
        return ResponseEntity.ok(ApiResponse.success("Project deleted",null));
    }
}
