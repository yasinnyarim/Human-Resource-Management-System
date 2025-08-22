package com.btgm.staj_projesi.config;

import com.fasterxml.jackson.datatype.hibernate5.jakarta.Hibernate5JakartaModule;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class JacksonConfig {

    @Bean
    public Hibernate5JakartaModule hibernate5JakartaModule() {
        Hibernate5JakartaModule module = new Hibernate5JakartaModule();
        // Eğer tembel (LAZY) alanlar null dönüyorsa ve yüklemek istiyorsan:
        // module.enable(Hibernate5JakartaModule.Feature.FORCE_LAZY_LOADING);
        // Yüklenmemiş lazy entity’leri id ile yazdırmak istersen:
        // module.enable(Hibernate5JakartaModule.Feature.SERIALIZE_IDENTIFIER_FOR_LAZY_NOT_LOADED_OBJECTS);
        return module;
    }
}
