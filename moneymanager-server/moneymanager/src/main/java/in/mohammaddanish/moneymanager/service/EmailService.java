
package in.mohammaddanish.moneymanager.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class EmailService {

    @Value("${BREVO_API_KEY}")
    private String apiKey;

    @Value("${BREVO_SENDER_EMAIL}")
    private String fromEmail;

    @Value("${BREVO_SENDER_NAME:MoneyManager}")
    private String senderName;

    public void sendEmail(String to, String subject, String body) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", apiKey);

        Map<String, Object> requestBody = Map.of(
                "sender", Map.of(
                        "name", senderName,
                        "email", fromEmail
                ),
                "to", List.of(Map.of("email", to)),
                "subject", subject,
                "textContent", body
        );

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(requestBody, headers);

        new RestTemplate().postForEntity(
                "https://api.brevo.com/v3/smtp/email",
                request,
                String.class
        );
    }

    public void sendEmailWithAttachment(
            String toAddress,
            String subject,
            String body,
            byte[] attachment,
            String filename
    ) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("api-key", apiKey);

        Map<String, Object> attachmentData = Map.of(
                "name", filename,
                "content", java.util.Base64.getEncoder()
                        .encodeToString(attachment)
        );

        Map<String, Object> requestBody = Map.of(
                "sender", Map.of(
                        "name", senderName,
                        "email", fromEmail
                ),
                "to", List.of(
                        Map.of("email", toAddress)
                ),
                "subject", subject,
                "textContent", body,
                "attachment", List.of(attachmentData)
        );

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(requestBody, headers);

        new RestTemplate().postForEntity(
                "https://api.brevo.com/v3/smtp/email",
                request,
                String.class
        );
    }
}
