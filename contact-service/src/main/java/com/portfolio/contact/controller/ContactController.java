package com.portfolio.contact.controller;
import com.portfolio.contact.dto.request.ContactRequest;
import com.portfolio.contact.dto.response.ApiResponse;
import com.portfolio.contact.dto.response.ContactResponse;
import com.portfolio.contact.enums.MessageStatus;
import com.portfolio.contact.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/v1/contact")
public class ContactController {
    private final ContactService contactService;
    public ContactController(ContactService s) { this.contactService=s; }
    @PostMapping("/send")
    public ResponseEntity<ApiResponse<ContactResponse>> send(@Valid @RequestBody ContactRequest request,HttpServletRequest httpRequest) {
        String ip=extractClientIp(httpRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success("Message sent successfully. I'll get back to you soon!",contactService.submit(request,ip)));
    }
    @GetMapping("/admin/messages")
    public ResponseEntity<ApiResponse<Page<ContactResponse>>> getAll(@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="20") int size) {
        return ResponseEntity.ok(ApiResponse.success("Messages fetched",contactService.getAll(PageRequest.of(page,size,Sort.by("createdAt").descending()))));
    }
    @GetMapping("/admin/messages/{id}")
    public ResponseEntity<ApiResponse<ContactResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Message fetched",contactService.getById(id)));
    }
    @GetMapping("/admin/messages/status/{status}")
    public ResponseEntity<ApiResponse<Page<ContactResponse>>> getByStatus(@PathVariable MessageStatus status,@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="20") int size) {
        return ResponseEntity.ok(ApiResponse.success("Messages by status fetched",contactService.getByStatus(status,PageRequest.of(page,size,Sort.by("createdAt").descending()))));
    }
    @GetMapping("/admin/messages/search")
    public ResponseEntity<ApiResponse<Page<ContactResponse>>> search(@RequestParam String keyword,@RequestParam(defaultValue="0") int page,@RequestParam(defaultValue="20") int size) {
        return ResponseEntity.ok(ApiResponse.success("Search results",contactService.search(keyword,PageRequest.of(page,size,Sort.by("createdAt").descending()))));
    }
    @GetMapping("/admin/messages/unread-count")
    public ResponseEntity<ApiResponse<Map<String,Long>>> getUnreadCount() {
        return ResponseEntity.ok(ApiResponse.success("Unread count fetched",Map.of("unreadCount",contactService.getUnreadCount())));
    }
    @PatchMapping("/admin/messages/{id}/read")
    public ResponseEntity<ApiResponse<ContactResponse>> markAsRead(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Message marked as read",contactService.markAsRead(id)));
    }
    @PatchMapping("/admin/messages/{id}/reply")
    public ResponseEntity<ApiResponse<ContactResponse>> reply(@PathVariable Long id,@RequestBody Map<String,String> body) {
        return ResponseEntity.ok(ApiResponse.success("Reply saved",contactService.reply(id,body.get("content"))));
    }
    @PatchMapping("/admin/messages/{id}/spam")
    public ResponseEntity<ApiResponse<ContactResponse>> markAsSpam(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Message marked as spam",contactService.markAsSpam(id)));
    }
    @PatchMapping("/admin/messages/{id}/archive")
    public ResponseEntity<ApiResponse<ContactResponse>> archive(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Message archived",contactService.archive(id)));
    }
    @DeleteMapping("/admin/messages/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        contactService.delete(id); return ResponseEntity.ok(ApiResponse.success("Message deleted",null));
    }
    private String extractClientIp(HttpServletRequest request) {
        String forwarded=request.getHeader("X-Forwarded-For");
        if(forwarded!=null&&!forwarded.isBlank()) return forwarded.split(",")[0].trim();
        return request.getRemoteAddr();
    }
}
