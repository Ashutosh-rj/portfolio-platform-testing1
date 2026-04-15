package com.portfolio.contact.service;
import com.portfolio.contact.entity.ContactMessage;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class EmailNotificationService {

    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);

    private final JavaMailSender mailSender;

    @Value("${notification.mail.to}")
    private String notificationTo;

    @Value("${notification.mail.from}")
    private String notificationFrom;

    public EmailNotificationService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendContactNotification(ContactMessage msg) {
        try {
            MimeMessage mail = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(mail, true, "UTF-8");

            helper.setFrom(notificationFrom);
            helper.setTo(notificationTo);
            helper.setSubject("📬 New Contact: " + sanitize(msg.getSubject()));
            helper.setText(buildHtml(msg), true);  // true = HTML

            mailSender.send(mail);
            log.info("Contact notification sent for message id={}", msg.getId());

        } catch (MessagingException e) {
            // Non-critical — message is already saved in DB
            log.error("Failed to send contact notification for id={}: {}", msg.getId(), e.getMessage());
        }
    }

    private String buildHtml(ContactMessage msg) {
        return """
            <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#f9f9f9;border-radius:8px;">
              <h2 style="color:#333;border-bottom:2px solid #4f46e5;padding-bottom:12px;">New Contact Message</h2>
              <table style="width:100%%;border-collapse:collapse;background:#fff;border-radius:6px;overflow:hidden;">
                <tr style="background:#f3f4f6;">
                  <td style="padding:10px 16px;font-weight:bold;width:120px;color:#555;">From</td>
                  <td style="padding:10px 16px;">%s</td>
                </tr>
                <tr>
                  <td style="padding:10px 16px;font-weight:bold;color:#555;">Email</td>
                  <td style="padding:10px 16px;"><a href="mailto:%s">%s</a></td>
                </tr>
                <tr style="background:#f3f4f6;">
                  <td style="padding:10px 16px;font-weight:bold;color:#555;">Subject</td>
                  <td style="padding:10px 16px;">%s</td>
                </tr>
                <tr>
                  <td style="padding:10px 16px;font-weight:bold;color:#555;vertical-align:top;">Message</td>
                  <td style="padding:10px 16px;white-space:pre-wrap;">%s</td>
                </tr>
                <tr style="background:#f3f4f6;">
                  <td style="padding:10px 16px;font-weight:bold;color:#555;">IP</td>
                  <td style="padding:10px 16px;font-size:12px;color:#888;">%s</td>
                </tr>
              </table>
              <p style="margin-top:16px;font-size:12px;color:#aaa;text-align:center;">Portfolio Contact System</p>
            </div>
            """.formatted(
                sanitize(msg.getSenderName()),
                sanitize(msg.getEmail()), sanitize(msg.getEmail()),
                sanitize(msg.getSubject()),
                sanitize(msg.getMessage()),
                msg.getSenderIp() != null ? msg.getSenderIp() : "unknown"
        );
    }

    private String sanitize(String input) {
        if (input == null) return "(none)";
        return input.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}