package com.btgm.staj_projesi.dto;

public class IzinRequestDTO {
    private String personelTcNo;
    private String izinTipi;
    private String baslangicTarihi; // "YYYY-MM-DD"
    private String bitisTarihi;     // "YYYY-MM-DD"
    private String aciklama;

    public String getPersonelTcNo() { return personelTcNo; }
    public void setPersonelTcNo(String personelTcNo) { this.personelTcNo = personelTcNo; }

    public String getIzinTipi() { return izinTipi; }
    public void setIzinTipi(String izinTipi) { this.izinTipi = izinTipi; }

    public String getBaslangicTarihi() { return baslangicTarihi; }
    public void setBaslangicTarihi(String baslangicTarihi) { this.baslangicTarihi = baslangicTarihi; }

    public String getBitisTarihi() { return bitisTarihi; }
    public void setBitisTarihi(String bitisTarihi) { this.bitisTarihi = bitisTarihi; }

    public String getAciklama() { return aciklama; }
    public void setAciklama(String aciklama) { this.aciklama = aciklama; }
}
