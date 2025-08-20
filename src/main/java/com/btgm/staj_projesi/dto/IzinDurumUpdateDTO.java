package com.btgm.staj_projesi.dto;

import com.btgm.staj_projesi.enums.IzinDurum;
import java.util.Locale;

public class IzinDurumUpdateDTO {
    private String yeniDurum; // ONAYLANDI | REDDEDILDI | ONAY_BEKLIYOR

    public IzinDurumUpdateDTO() { }
    public IzinDurumUpdateDTO(String yeniDurum) { this.yeniDurum = yeniDurum; }

    public String getYeniDurum() { return yeniDurum; }
    public void setYeniDurum(String yeniDurum) { this.yeniDurum = yeniDurum; }

    // Eski çağrıları kırmamak için alias:
    public String getDurum() { return yeniDurum; }

    // Güvenli enum dönüşümü:
    public IzinDurum getDurumEnum() {
        if (yeniDurum == null) return null;
        try {
            return IzinDurum.valueOf(yeniDurum.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            return null;
        }
    }
}
