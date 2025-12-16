package ma.blogguer.blog.controller;


import lombok.RequiredArgsConstructor;
import ma.blogguer.blog.dto.AuthResponse;
import ma.blogguer.blog.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class OAuth2Controller {

    private final AuthService authService;

    @PostMapping("/google")
    public ResponseEntity<AuthResponse> authenticateWithGoogle(@RequestBody Map<String, String> request) {
        String accessToken = request.get("accessToken");
        // Ici, vous devriez valider le token Google côté serveur
        // Pour simplifier, on va accepter directement
        return ResponseEntity.ok(authService.authenticateWithGoogleFromToken(accessToken));
    }
}