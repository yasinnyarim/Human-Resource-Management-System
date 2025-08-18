package com.btgm.staj_projesi.dto;

public class IzinDurumUpdateDTO {
    private String yeniDurum; // ONAYLANDI | REDDEDILDI | ONAY_BEKLIYOR

    public String getYeniDurum() { return yeniDurum; }
    public void setYeniDurum(String yeniDurum) { this.yeniDurum = yeniDurum; }
}
