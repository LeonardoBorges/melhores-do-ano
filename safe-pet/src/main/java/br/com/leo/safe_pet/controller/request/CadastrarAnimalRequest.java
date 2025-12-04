package br.com.leo.safe_pet.controller.response;

import br.com.leo.safe_pet.domain.enumerated.Porte;
import jakarta.validation.constraints.NotBlank;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;


@Document(collection = "Animal")
public class CadastrarAnimalRequest {

        @NotBlank
        private String nome;
        @NotBlank
        private String especie;
        private String raca;
        private String situacao;
        private Porte porte;


        public String getNome() {
            return nome;
        }

        public void setNome(String nome) {
            this.nome = nome;
        }

        public String getEspecie() {
            return especie;
        }

        public void setEspecie(String especie) {
            this.especie = especie;
        }

        public String getRaca() {
            return raca;
        }

        public void setRaca(String raca) {
            this.raca = raca;
        }

        public String getSituacao() {
            return situacao;
        }

        public void setSituacao(String situacao) {
            this.situacao = situacao;
        }

        public Porte getPorte() {
            return porte;
        }

        public void setPorte(Porte porte) {
            this.porte = porte;
        }

}
