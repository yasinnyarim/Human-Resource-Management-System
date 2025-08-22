package com.btgm.staj_projesi.service;

import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.repository.PersonelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final PersonelRepository personelRepository;

    @Override
    public UserDetails loadUserByUsername(String tcNo) throws UsernameNotFoundException {
        Personel p = personelRepository.findByTcNo(tcNo)
                .orElseThrow(() -> new UsernameNotFoundException("Kullanıcı bulunamadı: " + tcNo));

        // DB'de role = PERSONEL | IK_SORUMLUSU | DAIRE_BASKANI
        // -> SecurityConfig hasAuthority(...) kullanıyor, bu yüzden ROLE_ prefiksi EKLEME!
        List<GrantedAuthority> authorities =
                List.of(new SimpleGrantedAuthority(p.getRole()));

        return User.withUsername(p.getTcNo())
                .password(p.getPassword())
                .authorities(authorities)
                .accountExpired(false).accountLocked(false)
                .credentialsExpired(false).disabled(false)
                .build();
    }
}
