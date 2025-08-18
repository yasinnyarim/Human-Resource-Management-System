package com.btgm.staj_projesi.service;

import com.btgm.staj_projesi.dto.PersonelRequestDTO;
import com.btgm.staj_projesi.dto.PersonelUpdateDTO;
import com.btgm.staj_projesi.entity.Personel;

import java.util.List;

public interface PersonelService {

    /** IK_SORUMLUSU ve DAIRE_BASKANI görebilir */
    List<Personel> findAll();

    /** Tek personel detay */
    Personel findByTcNo(String tcNo);

    /** IK_SORUMLUSU günceller */
    Personel update(String tcNo, PersonelUpdateDTO dto);

    /** IK_SORUMLUSU yeni personel ekler */
    Personel create(PersonelRequestDTO dto);
}
