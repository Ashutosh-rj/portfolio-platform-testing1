package com.portfolio.contact.entity;
import com.portfolio.contact.enums.MessageStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.time.LocalDateTime;
@Entity
@Table(name="contact_messages",indexes={
    @Index(name="idx_contact_email",columnList="email"),
    @Index(name="idx_contact_status",columnList="status"),
    @Index(name="idx_contact_ip",columnList="senderIp"),
    @Index(name="idx_contact_created_at",columnList="createdAt")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ContactMessage {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false,length=150) private String senderName;
    @Column(nullable=false,length=200) private String email;
    @Column(length=200) private String subject;
    @Column(nullable=false,columnDefinition="TEXT") private String message;
    @Enumerated(EnumType.STRING) @Column(nullable=false,length=20) @Builder.Default private MessageStatus status=MessageStatus.UNREAD;
    @Column(length=50) private String senderIp;
    @Column(columnDefinition="TEXT") private String replyContent;
    private LocalDateTime repliedAt;
    @Column(nullable=false) @Builder.Default private boolean spam=false;
    @CreationTimestamp @Column(updatable=false) private LocalDateTime createdAt;
    @UpdateTimestamp private LocalDateTime updatedAt;
}
