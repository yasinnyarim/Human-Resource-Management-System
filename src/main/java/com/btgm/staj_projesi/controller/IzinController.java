package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.dto.IzinDurumUpdateDTO;
import com.btgm.staj_projesi.dto.IzinRequestDTO;
import com.btgm.staj_projesi.entity.Izin;
import com.btgm.staj_projesi.enums.IzinDurum;
import com.btgm.staj_projesi.service.IzinService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/izin")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class IzinController {

    private final IzinService izinService;

    /** PERSONEL -> yeni izin talebi */
    @PostMapping
    @PreAuthorize("hasRole('PERSONEL')")
    public ResponseEntity<Izin> create(@RequestBody @Valid IzinRequestDTO dto) {
        Izin saved = izinService.createFromDTO(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    /** DAIRE_BASKANI -> talebi onaylar */
    @PostMapping("/{id}/approve")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<Izin> approve(@PathVariable Long id) {
        return ResponseEntity.ok(izinService.approve(id));
    }

    /** DAIRE_BASKANI -> talebi reddeder */
    @PostMapping("/{id}/reject")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<Izin> reject(@PathVariable Long id) {
        return ResponseEntity.ok(izinService.reject(id));
    }

    /** DAIRE_BASKANI -> PATCH ile durum güncelle */
    @PatchMapping("/{id}/durum")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<Izin> updateDurum(@PathVariable Long id,
                                            @RequestBody @Valid IzinDurumUpdateDTO dto) {
        return ResponseEntity.ok(izinService.updateIzinDurumu(id, dto));
    }

    /** IK + DAIRE_BASKANI -> duruma göre liste */
    @GetMapping("/by-durum")
    @PreAuthorize("hasAnyRole('IK_SORUMLUSU','DAIRE_BASKANI')")
    public ResponseEntity<List<Izin>> listByDurum(@RequestParam String durum) {
        IzinDurum d = IzinDurum.valueOf(durum.trim().toUpperCase());
        return ResponseEntity.ok(izinService.getIzinlerByDurum(d.name()));
    }

    /** DAIRE_BASKANI -> bekleyenler */
    @GetMapping("/pending")
    @PreAuthorize("hasRole('DAIRE_BASKANI')")
    public ResponseEntity<List<Izin>> pending() {
        return ResponseEntity.ok(izinService.getPendingApprovals());
    }

    /** PERSONEL -> kendi izinleri */
    @GetMapping("/me/{tcNo}")
    @PreAuthorize("hasRole('PERSONEL')")
    public ResponseEntity<List<Izin>> myIzinler(@PathVariable String tcNo) {
        return ResponseEntity.ok(izinService.getByPersonel(tcNo));
    }
}
