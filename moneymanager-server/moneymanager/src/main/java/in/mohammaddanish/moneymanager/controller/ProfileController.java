package in.mohammaddanish.moneymanager.controller;

import in.mohammaddanish.moneymanager.dto.AuthDTO;
import in.mohammaddanish.moneymanager.dto.ProfileDTO;
import in.mohammaddanish.moneymanager.service.ProfileService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.view.RedirectView;

import java.util.Map;

@RestController
@RequiredArgsConstructor
public class ProfileController {

    private final ProfileService profileService;

    @PostMapping("/register")
    public ResponseEntity<ProfileDTO> registerProfile(@RequestBody ProfileDTO profileDTO) {
        ProfileDTO registeredProfile = profileService.registerProfile(profileDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(registeredProfile);
    }

    @Value("${app.frontend.url}")
    private String frontendUrl;

    @GetMapping("/activate")
    public RedirectView activateProfile(@RequestParam String token) {
        boolean isActivated = profileService.activateProfile(token);
        String redirectUrl = frontendUrl + (isActivated ? "/activate?status=success" : "/activate?status=failed");
        return new RedirectView(redirectUrl);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody AuthDTO authDTO) {
        try {
            if(!profileService.emailExists(authDTO.getEmail())) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                        "message", "Invalid email or password"
                ));
            }
            if(!profileService.isAccountActive(authDTO.getEmail())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of(
                        "message", "Account is not active. Please activate it by clicking the link sent to your provided email"
                ));
            }
            Map<String, Object> response = profileService.authenticateAndGenerateToken(authDTO);
            return ResponseEntity.ok(response);
        } catch(Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                    "message", e.getMessage()
            ));
        }
    }

    @GetMapping("/profile")
    public ResponseEntity<ProfileDTO> getPublicProfile() {
        ProfileDTO profile = profileService.getPublicProfile(null);
        return ResponseEntity.ok(profile);
    }
}
