package com.btgm.staj_projesi.entity;

import com.btgm.staj_projesi.enums.IzinDurum;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "izin")
public class Izin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // FK personel.tc_no
    @Column(name = "personel_tc_no", nullable = false, length = 11)
    private String personelTcNo;

    @Column(name = "izin_tipi", nullable = false, length = 100)
    private String izinTipi;

    @Column(name = "baslangic_tarihi", nullable = false)
    private LocalDate baslangicTarihi;

    @Column(name = "bitis_tarihi", nullable = false)
    private LocalDate bitisTarihi;

    @Column(name = "aciklama", length = 1000)
    private String aciklama;

    @Enumerated(EnumType.STRING)
    @Column(name = "durum", nullable = false, length = 20)
    private IzinDurum durum;

    // --- getters & setters ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPersonelTcNo() { return personelTcNo; }
    public void setPersonelTcNo(String personelTcNo) { this.personelTcNo = personelTcNo; }

    public String getIzinTipi() { return izinTipi; }
    public void setIzinTipi(String izinTipi) { this.izinTipi = izinTipi; }

    public LocalDate getBaslangicTarihi() { return baslangicTarihi; }
    public void setBaslangicTarihi(LocalDate baslangicTarihi) { this.baslangicTarihi = baslangicTarihi; }

    public LocalDate getBitisTarihi() { return bitisTarihi; }
    public void setBitisTarihi(LocalDate bitisTarihi) { this.bitisTarihi = bitisTarihi; }

    public String getAciklama() { return aciklama; }
    public void setAciklama(String aciklama) { this.aciklama = aciklama; }

    public IzinDurum getDurum() { return durum; }
    public void setDurum(IzinDurum durum) { this.durum = durum; }
}
