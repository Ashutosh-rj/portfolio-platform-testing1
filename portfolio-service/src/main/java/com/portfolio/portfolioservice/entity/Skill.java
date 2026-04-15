package com.portfolio.portfolioservice.entity;
import com.portfolio.portfolioservice.enums.SkillLevel;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;
@Entity @Table(name="skills")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Skill {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=100) private String name;
    @Column(nullable=false,length=100) private String category;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) private SkillLevel level;
    @Column(nullable=false) @Builder.Default private Integer proficiencyPercent=0;
    @Column(length=200) private String iconUrl;
    @Column(nullable=false) @Builder.Default private Integer displayOrder=0;
    @CreationTimestamp @Column(updatable=false) private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;
}
