package com.btgm.staj_projesi.service;

import com.btgm.staj_projesi.dto.IzinDurumUpdateDTO;
import com.btgm.staj_projesi.dto.IzinRequestDTO;
import com.btgm.staj_projesi.entity.Izin;

import java.util.List;

public interface IzinService {
    Izin createFromDTO(IzinRequestDTO dto);
    Izin approve(Long id);
    Izin reject(Long id);
    Izin updateIzinDurumu(Long id, IzinDurumUpdateDTO dto);
    List<Izin> getIzinlerByDurum(String durum);
    List<Izin> getPendingApprovals();
    List<Izin> getByPersonel(String tcNo);
}
