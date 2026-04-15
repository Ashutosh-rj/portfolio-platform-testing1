package com.portfolio.portfolioservice.repository;
import com.portfolio.portfolioservice.entity.Project;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface ProjectRepository extends JpaRepository<Project,Long> {
    Page<Project> findByStatus(ProjectStatus status, Pageable pageable);
    List<Project> findByFeaturedTrueOrderByDisplayOrderAsc();
    @Query("SELECT p FROM Project p WHERE LOWER(p.title) LIKE LOWER(CONCAT('%',:keyword,'%')) OR LOWER(p.techStack) LIKE LOWER(CONCAT('%',:keyword,'%'))")
    Page<Project> searchByKeyword(String keyword, Pageable pageable);
}
