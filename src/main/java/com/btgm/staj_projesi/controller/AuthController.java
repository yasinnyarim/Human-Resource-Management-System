package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.config.JwtUtil;
import com.btgm.staj_projesi.dto.auth.AuthResponse;
import com.btgm.staj_projesi.dto.auth.LoginRequest;
import com.btgm.staj_projesi.service.TokenCacheService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final TokenCacheService tokenCacheService;

    /** Kullanıcı girişi */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest req) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getUsername(), req.getPassword())
        );

        UserDetails ud = userDetailsService.loadUserByUsername(req.getUsername());

        // JWT üret ve Redis’e koy
        String jwt = jwtUtil.generateToken(ud);
        tokenCacheService.save(req.getUsername(), jwt, Duration.ofHours(10));

        // ROLE_ prefix’ini kaldırıp frontende sade rolü döndürüyoruz
        String role = ud.getAuthorities().stream()
                .findFirst()
                .map(a -> a.getAuthority().replaceFirst("^ROLE_", ""))
                .orElse("PERSONEL");

        return ResponseEntity.ok(new AuthResponse(jwt, req.getUsername(), role));
    }

    /** Tek token’ı geçersiz kıl */
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request) {
        String h = request.getHeader("Authorization");
        if (h != null && h.startsWith("Bearer ")) {
            String token = h.substring(7);
            tokenCacheService.invalidate(token);
        }
        return ResponseEntity.ok().build();
    }

    /** Tüm oturumları kapat */
    @PostMapping("/logout-all")
    public ResponseEntity<Void> logoutAll(HttpServletRequest request) {
        String h = request.getHeader("Authorization");
        if (h != null && h.startsWith("Bearer ")) {
            String token = h.substring(7);
            String username = jwtUtil.extractUsername(token);
            tokenCacheService.invalidateAllForUser(username);
        }
        return ResponseEntity.ok().build();
    }
}
