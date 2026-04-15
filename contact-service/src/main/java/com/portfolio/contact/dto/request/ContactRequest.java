package com.portfolio.contact.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
@Data
public class ContactRequest {
    @NotBlank(message="Name is required") @Size(min=2,max=150) private String senderName;
    @NotBlank(message="Email is required") @Email @Size(max=200) private String email;
    @Size(max=200) private String subject;
    @NotBlank(message="Message is required") @Size(min=10,max=3000) private String message;
}
