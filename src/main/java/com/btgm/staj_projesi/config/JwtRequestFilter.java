package com.btgm.staj_projesi.config;

import com.btgm.staj_projesi.service.TokenCacheService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
@Slf4j
public class JwtRequestFilter extends OncePerRequestFilter {

    private final UserDetailsService userDetailsService;
    private final JwtUtil jwtUtil;
    private final TokenCacheService tokenCacheService;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain) throws ServletException, IOException {

        // Preflight'ları hiç engelleme
        if ("OPTIONS".equalsIgnoreCase(request.getMethod())) {
            chain.doFilter(request, response);
            return;
        }

        final String authHeader = request.getHeader("Authorization");
        String username = null;
        String jwt = null;

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            jwt = authHeader.substring(7);
            try {
                username = jwtUtil.extractUsername(jwt); // TC No
            } catch (Exception ignored) { }
        }

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            UserDetails userDetails = this.userDetailsService.loadUserByUsername(username);

            boolean isJwtValid = false;
            try {
                isJwtValid = jwtUtil.validateToken(jwt, userDetails);
            } catch (Exception e) {
                log.debug("JWT validate error: {}", e.getMessage());
            }

            // 🔴 Eski davranış: Redis'te yoksa AUTH set edilmiyordu -> 403
            // 🟢 Yeni: Redis hatası/yoksa bile JWT geçerliyse kullanıcıyı içeri al.
            boolean isActiveInRedis = true;
            try {
                Boolean ok = tokenCacheService.isTokenValid(jwt);
                // null gelirse true sayalım (sert kilitlemeyelim)
                if (ok != null) isActiveInRedis = ok;
            } catch (Exception e) {
                log.warn("Redis token kontrolü başarısız: {} (JWT geçerliyse devam)", e.getMessage());
                isActiveInRedis = true;
            }

            if (isJwtValid && isActiveInRedis) {
                var authToken = new UsernamePasswordAuthenticationToken(
                        userDetails, null, userDetails.getAuthorities()
                );
                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                SecurityContextHolder.getContext().setAuthentication(authToken);

                // küçük debug: kim hangi rollerle geldi
                log.debug("Auth OK -> user: {}, roles: {}", username, userDetails.getAuthorities());
            } else {
                log.debug("Auth FAIL -> jwtValid={}, redisActive={}", isJwtValid, isActiveInRedis);
            }
        }

        chain.doFilter(request, response);
    }
}
