package com.btgm.staj_projesi.service.impl;

import com.btgm.staj_projesi.dto.PersonelRequestDTO;
import com.btgm.staj_projesi.dto.PersonelUpdateDTO;
import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.repository.PersonelRepository;
import com.btgm.staj_projesi.service.PersonelService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class PersonelServiceImpl implements PersonelService {

    private final PersonelRepository personelRepository;
    private final PasswordEncoder passwordEncoder; // SecurityConfig'te bean olmalı

    public PersonelServiceImpl(PersonelRepository personelRepository,
                               PasswordEncoder passwordEncoder) {
        this.personelRepository = personelRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public List<Personel> findAll() {
        return personelRepository.findAll();
    }

    @Override
    public Personel findByTcNo(String tcNo) {
        return personelRepository.findByTcNo(tcNo)
                .orElseThrow(() -> new EntityNotFoundException("Personel bulunamadı: " + tcNo));
    }

    @Override
    @Transactional
    public Personel update(String tcNo, PersonelUpdateDTO dto) {
        Personel p = findByTcNo(tcNo);

        if (dto.getFirstName() != null && !dto.getFirstName().isBlank()) {
            p.setFirstName(dto.getFirstName());
        }
        if (dto.getLastName() != null && !dto.getLastName().isBlank()) {
            p.setLastName(dto.getLastName());
        }
        if (dto.getTitle() != null && !dto.getTitle().isBlank()) {
            p.setTitle(dto.getTitle());
        }
        // Rol güncellemesi gerekiyorsa burada kontrol edip set edebilirsin

        return personelRepository.save(p);
    }

    @Override
    @Transactional
    public Personel create(PersonelRequestDTO dto) {
        // tcNo benzersiz olsun
        personelRepository.findByTcNo(dto.getTcNo()).ifPresent(p -> {
            throw new IllegalStateException("TC zaten kayıtlı: " + dto.getTcNo());
        });

        Personel p = new Personel();
        p.setTcNo(dto.getTcNo());
        p.setFirstName(dto.getFirstName());
        p.setLastName(dto.getLastName());
        p.setTitle(dto.getTitle());
        p.setRole(dto.getRole()); // "PERSONEL" | "IK_SORUMLUSU" | "DAIRE_BASKANI"
        // şifre encode
        p.setPassword(passwordEncoder.encode(dto.getPassword()));

        return personelRepository.save(p);
    }
}
