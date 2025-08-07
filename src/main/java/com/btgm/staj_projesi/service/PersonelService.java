package com.btgm.staj_projesi.service;

import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.repository.PersonelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder; // YENİ IMPORT
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PersonelService {

    private final PersonelRepository personelRepository;
    private final PasswordEncoder passwordEncoder; // YENİ EKlenen alan

    public List<Personel> getAllPersonel() {
        return personelRepository.findAll();
    }

    @Transactional
    public Personel updatePersonel(String tcNo, String yeniAd, String yeniSoyad, String yeniUnvan) {
        Personel personel = personelRepository.findByTcNo(tcNo)
                .orElseThrow(() -> new RuntimeException("Bu TC'ye sahip personel bulunamadı: " + tcNo));

        personel.setFirstName(yeniAd);
        personel.setLastName(yeniSoyad);
        personel.setTitle(yeniUnvan);

        return personelRepository.save(personel);
    }

    public Personel getPersonelByTcNo(String tcNo) {
        return personelRepository.findByTcNo(tcNo)
                .orElseThrow(() -> new RuntimeException("Personel bulunamadı: " + tcNo));
    }

    // YENİ EKLENEN METOT
    @Transactional
    public Personel createPersonel(Personel yeniPersonel) {
        // Yeni personelin şifresini şifreleyerek veritabanına kaydediyoruz.
        yeniPersonel.setPassword(passwordEncoder.encode(yeniPersonel.getPassword()));
        return personelRepository.save(yeniPersonel);
    }
}