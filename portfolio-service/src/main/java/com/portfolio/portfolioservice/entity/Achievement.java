package com.portfolio.portfolioservice.entity;
import com.portfolio.portfolioservice.enums.AchievementType;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDate;
import java.time.LocalDateTime;
@Entity @Table(name="achievements")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Achievement {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=200) private String title;
    @Column(nullable=false,columnDefinition="TEXT") private String description;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=40) private AchievementType type;
    @Column(length=100) private String platform;
    private Integer metricValue;
    @Column(length=100) private String metricLabel;
    @Column(length=500) private String profileUrl;
    private LocalDate achievedDate;
    @Column(nullable=false) @Builder.Default private boolean featured=false;
    @Column(nullable=false) @Builder.Default private Integer displayOrder=0;
    @CreationTimestamp @Column(updatable=false) private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;
}
