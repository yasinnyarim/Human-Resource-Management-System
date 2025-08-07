package com.btgm.staj_projesi.service;

import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.repository.IzinRepository;
import com.btgm.staj_projesi.repository.PersonelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class IzinService {

    private final IzinRepository izinRepository;
    private final PersonelRepository personelRepository;

    @Transactional
    public Izin createIzin(String personelTcNo, String izinTipi, LocalDate baslangicTarihi, LocalDate bitisTarihi, String aciklama) {
        Personel personel = personelRepository.findByTcNo(personelTcNo)
                .orElseThrow(() -> new RuntimeException("Personel bulunamadı: " + personelTcNo));

        Izin yeniIzin = new Izin();
        yeniIzin.setPersonel(personel);
        yeniIzin.setIzinTipi(izinTipi);
        yeniIzin.setBaslangicTarihi(baslangicTarihi);
        yeniIzin.setBitisTarihi(bitisTarihi);
        yeniIzin.setAciklama(aciklama);
        yeniIzin.setDurum("ONAY_BEKLIYOR");

        return izinRepository.save(yeniIzin);
    }

    // YENİ EKLENEN METOT 1: Duruma göre izinleri listele
    public List<Izin> getIzinlerByDurum(String durum) {
        return izinRepository.findByDurum(durum);
    }

    // YENİ EKLENEN METOT 2: Bir iznin durumunu güncelle
    @Transactional
    public Izin updateIzinDurumu(Long izinId, String yeniDurum) {
        Izin izin = izinRepository.findById(izinId)
                .orElseThrow(() -> new RuntimeException("İzin bulunamadı: " + izinId));

        izin.setDurum(yeniDurum);

        return izinRepository.save(izin);
    }
}