package br.com.leo.safe_pet.model;

import br.com.leo.safe_pet.domain.enumerated.Porte;
import jakarta.validation.constraints.NotBlank;
import org.springframework.lang.NonNull;

import java.time.LocalDate;

public class Animal {
    @NotBlank
    private String nome;
    @NotBlank
    private String especie;
    private String raca;
    private String situacao;
    private Porte porte;
    @NonNull
    private LocalDate dataNascimento;

}
