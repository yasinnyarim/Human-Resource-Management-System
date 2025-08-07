package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.service.PersonelService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement; // YENİ IMPORT
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/personel")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth") // YENİ EKLENEN ANNOTATION
public class PersonelController {

    private final PersonelService personelService;

    @GetMapping
    public ResponseEntity<List<Personel>> getAllPersonel() {
        List<Personel> personelList = personelService.getAllPersonel();
        return ResponseEntity.ok(personelList);
    }

    @PutMapping("/{tcNo}")
    public ResponseEntity<Personel> updatePersonel(@PathVariable String tcNo,
                                                   @RequestParam String yeniAd,
                                                   @RequestParam String yeniSoyad,
                                                   @RequestParam String yeniUnvan) {
        Personel guncellenmisPersonel = personelService.updatePersonel(tcNo, yeniAd, yeniSoyad, yeniUnvan);
        return ResponseEntity.ok(guncellenmisPersonel);
    }

    @GetMapping("/{tcNo}")
    public ResponseEntity<Personel> getPersonelByTcNo(@PathVariable String tcNo) {
        Personel personel = personelService.getPersonelByTcNo(tcNo);
        return ResponseEntity.ok(personel);
    }

    @PostMapping
    public ResponseEntity<Personel> createPersonel(@RequestBody Personel yeniPersonel) {
        Personel olusturulanPersonel = personelService.createPersonel(yeniPersonel);
        return ResponseEntity.status(HttpStatus.CREATED).body(olusturulanPersonel);
    }
}