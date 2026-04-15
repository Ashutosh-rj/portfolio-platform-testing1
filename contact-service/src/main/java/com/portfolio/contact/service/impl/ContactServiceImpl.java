package com.portfolio.contact.service.impl;
import com.portfolio.contact.dto.request.ContactRequest;
import com.portfolio.contact.dto.response.ContactResponse;
import com.portfolio.contact.entity.ContactMessage;
import com.portfolio.contact.enums.MessageStatus;
import com.portfolio.contact.exception.custom.ResourceNotFoundException;
import com.portfolio.contact.exception.custom.SpamDetectedException;
import com.portfolio.contact.repository.ContactRepository;
import com.portfolio.contact.service.ContactService;
import com.portfolio.contact.service.EmailNotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
@Service
public class ContactServiceImpl implements ContactService {
    private static final Logger log=LoggerFactory.getLogger(ContactServiceImpl.class);
    private final ContactRepository contactRepository;

    private final EmailNotificationService emailNotificationService;

    @Value("${contact.spam.max-messages-per-ip-per-hour:3}")
    private int maxMessagesPerIpPerHour;

    public ContactServiceImpl(ContactRepository r, EmailNotificationService emailNotificationService) {
        this.contactRepository = r;
        this.emailNotificationService = emailNotificationService;
    }

    @Override @Transactional
    public ContactResponse submit(ContactRequest request,String senderIp) {
        checkForSpam(senderIp,request.getEmail());
        ContactMessage message=ContactMessage.builder().senderName(request.getSenderName())
            .email(request.getEmail()).subject(request.getSubject()).message(request.getMessage())
            .status(MessageStatus.UNREAD).senderIp(senderIp).spam(false).build();
        ContactMessage saved=contactRepository.save(message);
        emailNotificationService.sendContactNotification(saved);
        return mapToPublicResponse(saved);
    }
    @Override @Transactional(readOnly=true)
    public Page<ContactResponse> getAll(Pageable pageable) { return contactRepository.findBySpamFalseOrderByCreatedAtDesc(pageable).map(this::mapToAdminResponse); }
    @Override @Transactional(readOnly=true)
    public Page<ContactResponse> getByStatus(MessageStatus status,Pageable pageable) { return contactRepository.findByStatusAndSpamFalseOrderByCreatedAtDesc(status,pageable).map(this::mapToAdminResponse); }
    @Override @Transactional(readOnly=true)
    public Page<ContactResponse> search(String keyword,Pageable pageable) { return contactRepository.search(keyword,pageable).map(this::mapToAdminResponse); }
    @Override @Transactional
    public ContactResponse getById(Long id) {
        ContactMessage message=findOrThrow(id);
        if(message.getStatus()==MessageStatus.UNREAD) { message.setStatus(MessageStatus.READ); contactRepository.save(message); }
        return mapToAdminResponse(message);
    }
    @Override @Transactional
    public ContactResponse markAsRead(Long id) { ContactMessage m=findOrThrow(id); m.setStatus(MessageStatus.READ); return mapToAdminResponse(contactRepository.save(m)); }
    @Override @Transactional
    public ContactResponse reply(Long id,String replyContent) {
        if(replyContent==null||replyContent.isBlank()) throw new IllegalArgumentException("Reply content must not be empty");
        ContactMessage m=findOrThrow(id);

        m.setReplyContent(replyContent); m.setRepliedAt(LocalDateTime.now()); m.setStatus(MessageStatus.REPLIED);
        return mapToAdminResponse(contactRepository.save(m));
    }
    @Override @Transactional
    public ContactResponse markAsSpam(Long id) { ContactMessage m=findOrThrow(id); m.setSpam(true); m.setStatus(MessageStatus.SPAM); return mapToAdminResponse(contactRepository.save(m)); }
    @Override @Transactional
    public ContactResponse archive(Long id) { ContactMessage m=findOrThrow(id); m.setStatus(MessageStatus.ARCHIVED); return mapToAdminResponse(contactRepository.save(m)); }
    @Override @Transactional
    public void delete(Long id) { if(!contactRepository.existsById(id)) throw new ResourceNotFoundException("ContactMessage",id); contactRepository.deleteById(id); }
    @Override @Transactional(readOnly=true)
    public long getUnreadCount() { return contactRepository.countByStatusAndSpamFalse(MessageStatus.UNREAD); }
    @Scheduled(cron="0 0 3 * * SUN") @Transactional
    public void archiveOldMessages() {
        int count=contactRepository.archiveOldReadMessages(LocalDateTime.now().minusDays(30));
        log.info("Scheduled archive: {} messages archived",count);
    }
    private void checkForSpam(String senderIp,String email) {
        LocalDateTime oneHourAgo=LocalDateTime.now().minusHours(1);
        if(contactRepository.countBySenderIpAndCreatedAtAfter(senderIp,oneHourAgo)>=maxMessagesPerIpPerHour) throw new SpamDetectedException();
        if(contactRepository.countByEmailAndCreatedAtAfter(email,oneHourAgo)>=maxMessagesPerIpPerHour) throw new SpamDetectedException();
    }
    private ContactMessage findOrThrow(Long id) { return contactRepository.findById(id).orElseThrow(()->new ResourceNotFoundException("ContactMessage",id)); }
    private ContactResponse mapToPublicResponse(ContactMessage m) {
        return ContactResponse.builder().id(m.getId()).senderName(m.getSenderName())
            .email(m.getEmail()).subject(m.getSubject()).message(m.getMessage()).createdAt(m.getCreatedAt()).build();
    }
    private ContactResponse mapToAdminResponse(ContactMessage m) {
        return ContactResponse.builder().id(m.getId()).senderName(m.getSenderName()).email(m.getEmail())
            .subject(m.getSubject()).message(m.getMessage()).status(m.getStatus())
            .replyContent(m.getReplyContent()).repliedAt(m.getRepliedAt())
            .createdAt(m.getCreatedAt()).updatedAt(m.getUpdatedAt()).build();
    }
}
