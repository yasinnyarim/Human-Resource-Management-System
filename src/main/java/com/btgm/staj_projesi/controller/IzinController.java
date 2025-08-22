package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.dto.IzinDurumUpdateDTO;
import com.btgm.staj_projesi.dto.IzinRequestDTO;
import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.service.IzinService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/izin")
public class IzinController {

    private final IzinService izinService;

    /** PERSONEL: yeni izin talebi oluşturur */
    @PostMapping
    @PreAuthorize("hasAuthority('PERSONEL')")
    public ResponseEntity<Izin> create(@RequestBody IzinRequestDTO dto) {
        Izin saved = izinService.createFromDTO(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    /** Herkes: kendi izinlerini görür */
    @GetMapping("/my")
    public ResponseEntity<List<Izin>> myIzins(Principal principal) {
        return ResponseEntity.ok(izinService.getByPersonel(principal.getName()));
    }

    /** Daire Başkanı / İK: bekleyen onayları görür */
    @GetMapping("/pending")
    @PreAuthorize("hasAnyAuthority('DAIRE_BASKANI','IK_SORUMLUSU')")
    public ResponseEntity<List<Izin>> getPendingApprovals() {
        return ResponseEntity.ok(izinService.getPendingApprovals());
    }

    /** Daire Başkanı / İK: durum günceller (ONAYLANDI | REDDEDILDI) */
    @PatchMapping("/{id}/durum")
    @PreAuthorize("hasAnyAuthority('DAIRE_BASKANI','IK_SORUMLUSU')")
    public ResponseEntity<Izin> updateDurum(@PathVariable Long id, @RequestBody IzinDurumUpdateDTO dto) {
        Izin updated = izinService.updateIzinDurumu(id, dto);
        return ResponseEntity.ok(updated);
    }

    /** Fallback: /approve */
    @PostMapping("/{id}/approve")
    @PreAuthorize("hasAnyAuthority('DAIRE_BASKANI','IK_SORUMLUSU')")
    public ResponseEntity<Izin> approve(@PathVariable Long id) {
        return ResponseEntity.ok(izinService.approve(id));
    }

    /** Fallback: /reject */
    @PostMapping("/{id}/reject")
    @PreAuthorize("hasAnyAuthority('DAIRE_BASKANI','IK_SORUMLUSU')")
    public ResponseEntity<Izin> reject(@PathVariable Long id) {
        return ResponseEntity.ok(izinService.reject(id));
    }
}
