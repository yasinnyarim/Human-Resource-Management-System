package com.btgm.staj_projesi.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
@RequiredArgsConstructor
public class TokenCacheService {

    private final StringRedisTemplate redis;

    private String userKey(String username) { return "TOKEN:USER:" + username; }
    private String tokenKey(String token)    { return "TOKEN:VAL:"  + token;    }

    /** Login sonrası: token’ı hem kullanıcıya hem de token’a göre yaz. */
    public void save(String username, String token, Duration ttl) {
        redis.opsForValue().set(userKey(username), token, ttl);
        redis.opsForValue().set(tokenKey(token), username, ttl);
    }

    /** Filtre: bu token Redis’te aktif mi? */
    public boolean isTokenValid(String token) {
        Boolean exists = redis.hasKey(tokenKey(token));
        return Boolean.TRUE.equals(exists);
    }

    /** Sadece eldeki token’ı geçersiz kıl. */
    public void invalidate(String token) {
        String u = redis.opsForValue().get(tokenKey(token));
        if (u != null) {
            redis.delete(userKey(u));
        }
        redis.delete(tokenKey(token));
    }

    /** Kullanıcının tüm oturumlarını kapat. */
    public void invalidateAllForUser(String username) {
        String current = redis.opsForValue().get(userKey(username));
        if (current != null) {
            redis.delete(tokenKey(current));
        }
        redis.delete(userKey(username));
    }
}
