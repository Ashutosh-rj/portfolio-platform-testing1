package com.portfolio.contact.repository;
import com.portfolio.contact.entity.ContactMessage;
import com.portfolio.contact.enums.MessageStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
@Repository
public interface ContactRepository extends JpaRepository<ContactMessage,Long> {
    Page<ContactMessage> findBySpamFalseOrderByCreatedAtDesc(Pageable pageable);
    Page<ContactMessage> findByStatusAndSpamFalseOrderByCreatedAtDesc(MessageStatus status,Pageable pageable);
    long countByStatusAndSpamFalse(MessageStatus status);
    long countBySenderIpAndCreatedAtAfter(String senderIp,LocalDateTime since);
    long countByEmailAndCreatedAtAfter(String email,LocalDateTime since);
    @Modifying
    @Query("UPDATE ContactMessage m SET m.status='ARCHIVED' WHERE m.status='READ' AND m.createdAt<:cutoff")
    int archiveOldReadMessages(LocalDateTime cutoff);
    @Query("SELECT m FROM ContactMessage m WHERE m.spam=false AND (LOWER(m.senderName) LIKE LOWER(CONCAT('%',:keyword,'%')) OR LOWER(m.email) LIKE LOWER(CONCAT('%',:keyword,'%')) OR LOWER(m.subject) LIKE LOWER(CONCAT('%',:keyword,'%')) OR LOWER(m.message) LIKE LOWER(CONCAT('%',:keyword,'%')))")
    Page<ContactMessage> search(String keyword,Pageable pageable);
}
