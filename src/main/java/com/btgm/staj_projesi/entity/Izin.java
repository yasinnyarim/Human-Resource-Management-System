package com.btgm.staj_projesi.entity;

import com.btgm.staj_projesi.enums.IzinDurum;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "izin")
@Getter
@Setter
@NoArgsConstructor
public class Izin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "izin_tipi")
    private String izinTipi;

    @Column(name = "baslangic_tarihi")
    private LocalDate baslangicTarihi;

    @Column(name = "bitis_tarihi")
    private LocalDate bitisTarihi;

    @Column(name = "aciklama")
    private String aciklama;

    @Enumerated(EnumType.STRING)
    @Column(name = "durum", nullable = false)
    private IzinDurum durum;

    // FK: izin.personel_id -> personel.tc_no
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "personel_id", referencedColumnName = "tc_no")
    private Personel personel;

    // NOT: personelTcNo alanı KALDIRILDI
}
