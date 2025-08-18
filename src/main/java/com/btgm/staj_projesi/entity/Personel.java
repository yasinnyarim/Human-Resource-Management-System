package com.btgm.staj_projesi.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "personel")
@Getter @Setter
public class Personel {

    // TC No birincil anahtar
    @Id
    @Column(name = "tc_no", length = 11, nullable = false, unique = true)
    private String tcNo;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @Column(name = "title")
    private String title;

    @Column(name = "password")
    private String password;

    // PERSONEL | IK_SORUMLUSU | DAIRE_BASKANI
    @Column(name = "role")
    private String role;
}
