package com.portfolio.portfolioservice.entity;
import com.portfolio.portfolioservice.enums.ProjectStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
@Entity @Table(name="projects")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Project {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=150) private String title;
    @Column(nullable=false,columnDefinition="TEXT") private String description;
    @Column(length=300) private String summary;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private ProjectStatus status;
    @Column(length=500) private String techStack;
    @Column(length=500) private String githubUrl;
    @Column(length=500) private String liveUrl;
    @Column(columnDefinition="TEXT") private String highlights;
    private LocalDate startDate;
    private LocalDate endDate;
    @Column(nullable=false) @Builder.Default private boolean featured=false;
    @Column(nullable=false) @Builder.Default private Integer displayOrder=0;
    @CreationTimestamp @Column(updatable=false) private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;
}
