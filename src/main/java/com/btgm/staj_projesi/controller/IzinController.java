package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.service.IzinService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement; // YENİ IMPORT
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/izinler")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth") // YENİ EKLENEN ANNOTATION
public class IzinController {

    private final IzinService izinService;

    @PostMapping
    public ResponseEntity<Izin> createIzin(@RequestParam String personelTcNo,
                                           @RequestParam String izinTipi,
                                           @RequestParam LocalDate baslangicTarihi,
                                           @RequestParam LocalDate bitisTarihi,
                                           @RequestParam(required = false) String aciklama) {

        Izin olusturulanIzin = izinService.createIzin(personelTcNo, izinTipi, baslangicTarihi, bitisTarihi, aciklama);
        return ResponseEntity.ok(olusturulanIzin);
    }

    @GetMapping
    public ResponseEntity<List<Izin>> getIzinlerByDurum(@RequestParam String durum) {
        List<Izin> izinler = izinService.getIzinlerByDurum(durum);
        return ResponseEntity.ok(izinler);
    }

    @PutMapping("/{izinId}/durum")
    public ResponseEntity<Izin> updateIzinDurumu(@PathVariable Long izinId, @RequestParam String yeniDurum) {
        Izin guncellenmisIzin = izinService.updateIzinDurumu(izinId, yeniDurum);
        return ResponseEntity.ok(guncellenmisIzin);
    }
}