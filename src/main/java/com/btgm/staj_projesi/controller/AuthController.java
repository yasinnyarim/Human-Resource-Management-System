package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.config.JwtUtil;
import lombok.AllArgsConstructor;
import lombok.Getter;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Login isteğini tutacak sınıf
class LoginRequest {
    public String username;
    public String password;
}

// Cevap olarak JWT'yi dönecek sınıf
@AllArgsConstructor
@Getter
class AuthResponse {
    private final String jwt;
}

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;

    // Constructor
    public AuthController(AuthenticationManager authenticationManager, UserDetailsService userDetailsService, JwtUtil jwtUtil) {
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<?> createAuthenticationToken(@RequestBody LoginRequest loginRequest) throws Exception {
        // Kullanıcı adı/şifre doğru mu diye kontrol et
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.username, loginRequest.password)
        );

        // Kullanıcı bilgilerini veritabanından al
        final UserDetails userDetails = userDetailsService.loadUserByUsername(loginRequest.username);

        // JWT'yi oluştur
        final String jwt = jwtUtil.generateToken(userDetails);

        // JWT'yi cevap olarak dön
        return ResponseEntity.ok(new AuthResponse(jwt));
    }
}