package com.btgm.staj_projesi.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PersonelRequestDTO {

    @NotBlank(message = "TC Kimlik numarası boş olamaz")
    @Size(min = 11, max = 11, message = "TC Kimlik numarası 11 haneli olmalıdır")
    @Pattern(regexp = "^[0-9]{11}$", message = "TC Kimlik numarası sadece rakamlardan oluşmalıdır")
    private String tcNo;

    @NotBlank(message = "İsim boş olamaz")
    @Size(min = 2, max = 50, message = "İsim 2 ile 50 karakter arasında olmalıdır")
    private String firstName;

    @NotBlank(message = "Soyisim boş olamaz")
    @Size(min = 2, max = 50, message = "Soyisim 2 ile 50 karakter arasında olmalıdır")
    private String lastName;

    @NotBlank(message = "Şifre boş olamaz")
    @Size(min = 5, max = 100, message = "Şifre en az 5 karakterli olmalıdır")
    private String password;

    @NotBlank(message = "Ünvan boş olamaz")
    private String title;

    @NotBlank(message = "Rol boş olamaz")
    private String role;
}
