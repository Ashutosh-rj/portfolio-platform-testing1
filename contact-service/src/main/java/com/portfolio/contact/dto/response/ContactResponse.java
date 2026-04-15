package com.portfolio.contact.dto.response;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.portfolio.contact.enums.MessageStatus;
import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;
@Data @Builder @JsonInclude(JsonInclude.Include.NON_NULL)
public class ContactResponse {
    private Long id;
    private String senderName;
    private String email;
    private String subject;
    private String message;
    private MessageStatus status;
    private String replyContent;
    private LocalDateTime repliedAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
