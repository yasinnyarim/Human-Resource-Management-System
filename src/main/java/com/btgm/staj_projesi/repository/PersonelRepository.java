package com.btgm.staj_projesi.repository;

import com.btgm.staj_projesi.entity.Personel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PersonelRepository extends JpaRepository<Personel, String> {
    Optional<Personel> findByTcNo(String tcNo);
    boolean existsByTcNo(String tcNo);
}
