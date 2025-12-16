package ma.blogguer.blog.service;


import lombok.RequiredArgsConstructor;
import ma.blogguer.blog.dto.*;
import ma.blogguer.blog.entity.User;
import ma.blogguer.blog.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthResponse register(RegisterRequest request) {
        // Vérifier si l'email existe déjà
        if (userRepository.existsByEmail(request.getEmail())) {
            return AuthResponse.error("Cet email est déjà utilisé");
        }

        // Vérifier si le username existe déjà
        if (userRepository.existsByUsername(request.getUsername())) {
            return AuthResponse.error("Ce nom d'utilisateur est déjà utilisé");
        }

        // Vérifier la confirmation du mot de passe
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return AuthResponse.error("Les mots de passe ne correspondent pas");
        }

        var user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(User.Role.READER)
                .enabled(true)
                .build();

        userRepository.save(user);

        var jwtToken = jwtService.generateToken(user);
        return AuthResponse.success(
                jwtToken,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name()
        );
    }

    public AuthResponse authenticate(AuthRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );

            var user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

            if (!user.isEnabled()) {
                return AuthResponse.error("Le compte est désactivé");
            }

            var jwtToken = jwtService.generateToken(user);
            return AuthResponse.success(
                    jwtToken,
                    user.getId(),
                    user.getUsername(),
                    user.getEmail(),
                    user.getRole().name()
            );
        } catch (Exception e) {
            return AuthResponse.error("Email ou mot de passe incorrect");
        }
    }

    public AuthResponse authenticateWithGoogle(OAuth2UserInfo userInfo) {
        // Vérifier si l'utilisateur existe déjà
        var user = userRepository.findByEmail(userInfo.getEmail())
                .orElseGet(() -> {
                    // Créer un nouvel utilisateur
                    var newUser = User.builder()
                            .username(userInfo.getEmail().split("@")[0])
                            .email(userInfo.getEmail())
                            .provider("GOOGLE")
                            .providerId(userInfo.getId())
                            .role(User.Role.READER)
                            .enabled(true)
                            .avatar(userInfo.getPicture())
                            .build();
                    return userRepository.save(newUser);
                });

        var jwtToken = jwtService.generateToken(user);
        return AuthResponse.success(
                jwtToken,
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRole().name()
        );
    }

    // Méthode pour récupérer le profil utilisateur
    public UserProfile getCurrentUser(String token) {
        // Extraire l'email du token
        String userEmail = jwtService.extractUsername(token);

        var user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        return UserProfile.fromUser(user);
    }

    // Méthode pour valider un token
    public boolean validateToken(String token) {
        try {
            String userEmail = jwtService.extractUsername(token);
            var user = userRepository.findByEmail(userEmail)
                    .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

            return jwtService.isTokenValid(token, user);
        } catch (Exception e) {
            return false;
        }
    }

    public AuthResponse authenticateWithGoogleFromToken(String googleToken) {
        try {
            // Valider le token Google
            OAuth2UserInfo userInfo = validateGoogleToken(googleToken);
            return authenticateWithGoogle(userInfo);
        } catch (Exception e) {
            return AuthResponse.error("Échec de l'authentification Google");
        }
    }


    private OAuth2UserInfo validateGoogleToken(String token) {
        // Utiliser Google API pour valider le token
        // Pour le moment, on simule
        // En production, utilisez: https://oauth2.googleapis.com/tokeninfo?id_token={token}

        // Simuler l'extraction des infos
        return OAuth2UserInfo.builder()
                .id("google-user-id")
                .email("user@gmail.com")
                .name("John Doe")
                .givenName("John")
                .familyName("Doe")
                .picture("https://avatar.url")
                .provider("google")
                .build();
    }
}