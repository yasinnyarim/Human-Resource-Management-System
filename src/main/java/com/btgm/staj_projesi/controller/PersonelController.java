package com.btgm.staj_projesi.controller;

import com.btgm.staj_projesi.dto.PersonelRequestDTO;
import com.btgm.staj_projesi.dto.PersonelUpdateDTO;
import com.btgm.staj_projesi.entity.Personel;
import com.btgm.staj_projesi.service.PersonelService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/personel")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
public class PersonelController {

    private final PersonelService personelService;

    /** IK_SORUMLUSU + DAIRE_BASKANI -> liste */
    @PreAuthorize("hasAnyAuthority('IK_SORUMLUSU','DAIRE_BASKANI')")
    @GetMapping
    public ResponseEntity<List<Personel>> list() {
        return ResponseEntity.ok(personelService.findAll());
    }

    /** IK_SORUMLUSU + DAIRE_BASKANI -> tek kayıt */
    @PreAuthorize("hasAnyAuthority('IK_SORUMLUSU','DAIRE_BASKANI')")
    @GetMapping("/{tcNo}")
    public ResponseEntity<Personel> getOne(@PathVariable String tcNo) {
        return ResponseEntity.ok(personelService.findByTcNo(tcNo));
    }

    /** IK_SORUMLUSU -> güncelle */
    @PreAuthorize("hasAuthority('IK_SORUMLUSU')")
    @PutMapping("/{tcNo}")
    public ResponseEntity<Personel> update(@PathVariable String tcNo,
                                           @RequestBody @Valid PersonelUpdateDTO dto) {
        return ResponseEntity.ok(personelService.update(tcNo, dto));
    }

    /** IK_SORUMLUSU -> yeni personel */
    @PreAuthorize("hasAuthority('IK_SORUMLUSU')")
    @PostMapping
    public ResponseEntity<Personel> create(@RequestBody @Valid PersonelRequestDTO dto) {
        Personel saved = personelService.create(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }
}
