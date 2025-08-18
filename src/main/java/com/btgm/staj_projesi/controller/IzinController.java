package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.dto.IzinDurumUpdateDTO;
import com.btgm.staj_projesi.dto.IzinRequestDTO;
import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.service.IzinService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/izin")
public class IzinController {

    private final IzinService izinService;

    public IzinController(IzinService izinService) {
        this.izinService = izinService;
    }

    // PERSONEL -> yeni izin talebi
    @PostMapping
    @PreAuthorize("hasRole('PERSONEL')")
    public ResponseEntity<Izin> create(@RequestBody @Valid IzinRequestDTO dto) {
        return ResponseEntity.ok(izinService.createFromDTO(dto));
    }

    // DAIRE_BASKANI -> talebi onaylar
    @PostMapping("/{id}/approve")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<Izin> approve(@PathVariable Long id) {
        return ResponseEntity.ok(izinService.approve(id));
    }

    // DAIRE_BASKANI -> talebi reddeder
    @PostMapping("/{id}/reject")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<Izin> reject(@PathVariable Long id) {
        return ResponseEntity.ok(izinService.reject(id));
    }

    // DAIRE_BASKANI -> PATCH ile durum güncelle (ONAYLANDI/REDDEDILDI/ONAY_BEKLIYOR)
    @PatchMapping("/{id}/durum")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<Izin> updateDurum(@PathVariable Long id,
                                            @RequestBody IzinDurumUpdateDTO dto) {
        return ResponseEntity.ok(izinService.updateIzinDurumu(id, dto));
    }

    // IK + DAIRE_BASKANI -> duruma göre liste (örn: ?durum=ONAY_BEKLIYOR)
    @GetMapping("/by-durum")
    @PreAuthorize("hasAnyRole('IK_SORUMLUSU','DAIRE_BASKANI')")
    public ResponseEntity<List<Izin>> listByDurum(@RequestParam String durum) {
        return ResponseEntity.ok(izinService.getIzinlerByDurum(durum));
    }

    // DAIRE_BASKANI -> bekleyenler (onay ekranı)
    @GetMapping("/pending")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<List<Izin>> pending() {
        return ResponseEntity.ok(izinService.getPendingApprovals());
    }

    // PERSONEL -> kendi izinlerini görmesi için (istenirse)
    @GetMapping("/me/{tcNo}")
    @PreAuthorize("hasRole('PERSONEL')")
    public ResponseEntity<List<Izin>> myIzinler(@PathVariable String tcNo) {
        return ResponseEntity.ok(izinService.getByPersonel(tcNo));
    }
}
