package com.portfolio.portfolioservice.entity;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
@Entity @Table(name="experiences")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Experience {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=150) private String company;
    @Column(nullable=false,length=150) private String role;
    @Column(nullable=false,length=200) private String location;
    @Column(nullable=false,columnDefinition="TEXT") private String description;
    @Column(columnDefinition="TEXT") private String responsibilities;
    @Column(length=500) private String techUsed;
    @Column(nullable=false) private LocalDate startDate;
    private LocalDate endDate;
    @Column(nullable=false) @Builder.Default private boolean current=false;
    @Column(length=500) private String companyLogoUrl;
    @Column(nullable=false) @Builder.Default private Integer displayOrder=0;
    @CreationTimestamp @Column(updatable=false) private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;
}
