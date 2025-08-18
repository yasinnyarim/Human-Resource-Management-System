package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.config.JwtUtil;
import com.btgm.staj_projesi.dto.auth.AuthResponse;
import com.btgm.staj_projesi.dto.auth.LoginRequest;
import com.btgm.staj_projesi.service.TokenCacheService;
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
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final TokenCacheService tokenCacheService;

    /**
     * Kullanıcı girişi: body = { "username": "...", "password": "..." }
     * Dönen: { jwt, tcNo, role }
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        // Kimlik doğrula
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.getUsername(), req.getPassword())
        );

        // Kullanıcı detayını çek
        UserDetails ud = userDetailsService.loadUserByUsername(req.getUsername());

        // JWT üret
        String jwt = jwtUtil.generateToken(ud);

        // Token'ı Redis'e yaz (10 saat)
        tokenCacheService.save(req.getUsername(), jwt, Duration.ofHours(10));

        // Rolü metin olarak çıkar (ROLE_ prefix'ini kırp)
        String role = ud.getAuthorities().stream()
                .findFirst()
                .map(a -> a.getAuthority().replaceFirst("^ROLE_", ""))
                .orElse("PERSONEL");

        // Frontend'e kullanıcı bilgisi + token gönder
        return ResponseEntity.ok(new AuthResponse(jwt, req.getUsername(), role));
    }

    /**
     * Elde bulunan tek token'ı geçersiz kıl.
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        String h = request.getHeader("Authorization");
        if (h != null && h.startsWith("Bearer ")) {
            String token = h.substring(7);
            tokenCacheService.invalidate(token);
        }
        return ResponseEntity.ok().build();
    }

    /**
     * Kullanıcıya ait tüm oturumları kapat (tüm token'larını Redis'ten sil).
     */
    @PostMapping("/logout-all")
    public ResponseEntity<?> logoutAll(HttpServletRequest request) {
        String h = request.getHeader("Authorization");
        if (h != null && h.startsWith("Bearer ")) {
            String token = h.substring(7);
            String username = jwtUtil.extractUsername(token);
            tokenCacheService.invalidateAllForUser(username);
        }
        return ResponseEntity.ok().build();
    }
}
