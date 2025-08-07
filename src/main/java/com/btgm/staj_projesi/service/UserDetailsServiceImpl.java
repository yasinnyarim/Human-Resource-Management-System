package com.btgm.staj_projesi.service; // Paket adını kontrol et

import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.repository.PersonelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final PersonelRepository personelRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Personel personel = personelRepository.findByTcNo(username)
                .orElseThrow(() -> new UsernameNotFoundException("Kullanıcı bulunamadı: " + username));

        // --- DEĞİŞİKLİK BURADA ---
        // Spring Security standardı olan "ROLE_" ön ekini ekliyoruz.
        SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + personel.getRole());

        return new User(personel.getTcNo(), personel.getPassword(), Collections.singletonList(authority));
    }
}