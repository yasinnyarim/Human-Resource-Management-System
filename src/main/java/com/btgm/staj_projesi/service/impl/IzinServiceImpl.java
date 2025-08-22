package com.btgm.staj_projesi.service.impl;

import com.btgm.staj_projesi.dto.IzinDurumUpdateDTO;
import com.btgm.staj_projesi.dto.IzinRequestDTO;
import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.enums.IzinDurum;
import com.btgm.staj_projesi.repository.IzinRepository;
import com.btgm.staj_projesi.repository.PersonelRepository;
import com.btgm.staj_projesi.service.IzinService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class IzinServiceImpl implements IzinService {

    private final IzinRepository izinRepository;
    private final PersonelRepository personelRepository;

    private String currentTcNo() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null) {
            throw new IllegalStateException("Kullanıcı oturumu bulunamadı.");
        }
        return auth.getName();
    }

    @Override
    public Izin createFromDTO(IzinRequestDTO dto) {
        String tcNo = currentTcNo();
        Personel p = personelRepository.findByTcNo(tcNo)
                .orElseThrow(() -> new IllegalStateException("Personel bulunamadı: " + tcNo));

        Izin izin = new Izin();
        izin.setIzinTipi(dto.getIzinTipi());
        izin.setBaslangicTarihi(dto.getBaslangicTarihi());
        izin.setBitisTarihi(dto.getBitisTarihi());
        izin.setAciklama(dto.getAciklama());
        izin.setDurum(IzinDurum.ONAY_BEKLIYOR);
        izin.setPersonel(p);

        return izinRepository.save(izin);
    }

    @Override
    public Izin approve(Long id) {
        Izin izin = izinRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("İzin kaydı bulunamadı: " + id));
        izin.setDurum(IzinDurum.ONAYLANDI);
        return izinRepository.save(izin);
    }

    @Override
    public Izin reject(Long id) {
        Izin izin = izinRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("İzin kaydı bulunamadı: " + id));
        izin.setDurum(IzinDurum.REDDEDILDI); // <- DİKKAT: senin enum adın "REDDEDILDI"
        return izinRepository.save(izin);
    }

    @Override
    public Izin updateIzinDurumu(Long id, IzinDurumUpdateDTO dto) {
        Izin izin = izinRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("İzin kaydı bulunamadı: " + id));

        IzinDurum yeni = dto.getDurumEnum();
        if (yeni == null) {
            throw new IllegalArgumentException("Geçersiz durum: " + dto.getYeniDurum());
        }
        izin.setDurum(yeni);
        return izinRepository.save(izin);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Izin> getIzinlerByDurum(String durum) {
        IzinDurum e = IzinDurum.valueOf(durum.trim().toUpperCase());
        return izinRepository.findByDurum(e);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Izin> getPendingApprovals() {
        return izinRepository.findByDurum(IzinDurum.ONAY_BEKLIYOR);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Izin> getByPersonel(String tcNo) {
        return izinRepository.findByPersonel_TcNo(tcNo);
    }
}
