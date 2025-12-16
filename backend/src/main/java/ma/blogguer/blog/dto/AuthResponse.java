package ma.blogguer.blog.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String type = "Bearer"; // Type de token
    private Long userId;
    private String username;
    private String email;
    private String role;
    private String message;

    // Constructeur pour succès
    public static AuthResponse success(String token, Long userId, String username, String email, String role) {
        return AuthResponse.builder()
                .token(token)
                .userId(userId)
                .username(username)
                .email(email)
                .role(role)
                .message("Authentification réussie")
                .build();
    }

    // Constructeur pour erreur
    public static AuthResponse error(String message) {
        return AuthResponse.builder()
                .token(null)
                .message(message)
                .build();
    }
}