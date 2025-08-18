package com.btgm.staj_projesi.repository;

import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.enums.IzinDurum;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IzinRepository extends JpaRepository<Izin, Long> {
    List<Izin> findByDurum(IzinDurum durum);
    List<Izin> findByPersonelTcNoOrderByBaslangicTarihiDesc(String personelTcNo);
    List<Izin> findByDurumOrderByBaslangicTarihiDesc(IzinDurum durum);
}
