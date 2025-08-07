package com.btgm.staj_projesi.repository;

import com.btgm.staj_projesi.entity.Izin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface IzinRepository extends JpaRepository<Izin, Long> {

    // YENİ EKLENEN METOT:
    List<Izin> findByDurum(String durum);
}