package com.portfolio.auth.dto.request;
import jakarta.validation.constraints.*;
import lombok.Data;
@Data
public class RegisterRequest {
    @NotBlank(message="Full name is required") @Size(min=2,max=100) private String fullName;
    @NotBlank(message="Email is required") @Email(message="Must be a valid email") private String email;
    @NotBlank(message="Password is required") @Size(min=8,message="Password must be at least 8 characters") private String password;
}
