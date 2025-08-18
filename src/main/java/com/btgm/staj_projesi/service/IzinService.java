package com.btgm.staj_projesi.service;

import com.btgm.staj_projesi.dto.IzinDurumUpdateDTO;
import com.btgm.staj_projesi.dto.IzinRequestDTO;
import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.enums.IzinDurum;
import com.btgm.staj_projesi.repository.IzinRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
public class IzinService {

    private final IzinRepository izinRepository;
    private static final DateTimeFormatter ISO = DateTimeFormatter.ISO_LOCAL_DATE;

    public IzinService(IzinRepository izinRepository) {
        this.izinRepository = izinRepository;
    }

    // Personel yeni izin talebi oluşturur
    public Izin createFromDTO(IzinRequestDTO dto) {
        Izin i = new Izin();
        i.setPersonelTcNo(dto.getPersonelTcNo());
        i.setIzinTipi(dto.getIzinTipi());
        i.setBaslangicTarihi(LocalDate.parse(dto.getBaslangicTarihi(), ISO));
        i.setBitisTarihi(LocalDate.parse(dto.getBitisTarihi(), ISO));
        i.setAciklama(dto.getAciklama());
        i.setDurum(IzinDurum.ONAY_BEKLIYOR);
        return izinRepository.save(i);
    }

    // Daire başkanı onaylar
    public Izin approve(Long id) {
        Izin i = izinRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("İzin bulunamadı"));
        i.setDurum(IzinDurum.ONAYLANDI);
        return izinRepository.save(i);
    }

    // Daire başkanı reddeder
    public Izin reject(Long id) {
        Izin i = izinRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("İzin bulunamadı"));
        i.setDurum(IzinDurum.REDDEDILDI);
        return izinRepository.save(i);
    }

    // Genel amaçlı güncelleme (controller'da PATCH /{id}/durum için)
    public Izin updateIzinDurumu(Long izinId, String yeniDurum) {
        Izin i = izinRepository.findById(izinId).orElseThrow(() -> new IllegalArgumentException("İzin bulunamadı"));
        IzinDurum d = IzinDurum.valueOf(yeniDurum);
        i.setDurum(d);
        return izinRepository.save(i);
    }

    // DTO ile çağırmak istersen
    public Izin updateIzinDurumu(Long izinId, IzinDurumUpdateDTO dto) {
        return updateIzinDurumu(izinId, dto.getYeniDurum());
    }

    // Duruma göre listeleme (IK + Daire Başkanı)
    public List<Izin> getIzinlerByDurum(String durum) {
        IzinDurum d = IzinDurum.valueOf(durum);
        return izinRepository.findByDurumOrderByBaslangicTarihiDesc(d);
    }

    // Bekleyen izinleri getir (Daire Başkanı ekranı)
    public List<Izin> getPendingApprovals() {
        return izinRepository.findByDurumOrderByBaslangicTarihiDesc(IzinDurum.ONAY_BEKLIYOR);
    }

    // Personelin kendi izinleri (isteğe bağlı – personel sayfası)
    public List<Izin> getByPersonel(String tcNo) {
        return izinRepository.findByPersonelTcNoOrderByBaslangicTarihiDesc(tcNo);
    }
}
