package com.btgm.staj_projesi.dto;

import java.time.LocalDate;

public class IzinRequestDTO {
    private String izinTipi;
    private LocalDate baslangicTarihi;
    private LocalDate bitisTarihi;
    private String aciklama;

    public String getIzinTipi() { return izinTipi; }
    public void setIzinTipi(String izinTipi) { this.izinTipi = izinTipi; }

    public LocalDate getBaslangicTarihi() { return baslangicTarihi; }
    public void setBaslangicTarihi(LocalDate baslangicTarihi) { this.baslangicTarihi = baslangicTarihi; }

    public LocalDate getBitisTarihi() { return bitisTarihi; }
    public void setBitisTarihi(LocalDate bitisTarihi) { this.bitisTarihi = bitisTarihi; }

    public String getAciklama() { return aciklama; }
    public void setAciklama(String aciklama) { this.aciklama = aciklama; }
}
