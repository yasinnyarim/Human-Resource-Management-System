package com.btgm.staj_projesi.dto.auth;

import lombok.AllArgsConstructor;
import lombok.Getter;

@AllArgsConstructor
@Getter
public class AuthResponse {
    private final String jwt;
    private final String tcNo;
    private final String role; // IK_SORUMLUSU | DAIRE_BASKANI | PERSONEL
}
