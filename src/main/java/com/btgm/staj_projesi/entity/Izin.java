package com.btgm.staj_projesi.entity;

import com.fasterxml.jackson.annotation.JsonIgnore; // EKLENEN YENİ IMPORT
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "izin")
@Getter
@Setter
public class Izin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "izin_tipi", nullable = false)
    private String izinTipi;

    @Column(name = "baslangic_tarihi", nullable = false)
    private LocalDate baslangicTarihi;

    @Column(name = "bitis_tarihi", nullable = false)
    private LocalDate bitisTarihi;

    @Column(name = "aciklama")
    private String aciklama;

    @Column(name = "durum", nullable = false)
    private String durum;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "personel_id", nullable = false)
    @JsonIgnore // EKLENEN YENİ SATIR
    private Personel personel;
}