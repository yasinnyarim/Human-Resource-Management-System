package com.btgm.staj_projesi.repository;

import com.btgm.staj_projesi.entity.Personel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional; // Bu import'u ekle

@Repository
public interface PersonelRepository extends JpaRepository<Personel, Long> {

    // YENİ EKLENEN METOT:
    // Spring Data JPA, bu metodun isminden ne yapması gerektiğini anlar.
    // "tcNo" sütununa göre bir Personel arayacak.
    Optional<Personel> findByTcNo(String tcNo);
}
