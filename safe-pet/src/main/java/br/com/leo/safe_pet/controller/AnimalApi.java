package br.com.leo.safe_pet.api;

import br.com.leo.safe_pet.domain.Animal;
import br.com.leo.safe_pet.repository.AnimalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/animais")
public class AnimalApi {

    @Autowired
    private AnimalRepository animalRepository;


    @GetMapping("/listar")
    public List<Animal> listarTodos() {
        return animalRepository.findAll();
    }



    @PostMapping
    public Animal cadastrar(@RequestBody Animal animal){
        return animalRepository.save(animal);

    }
}
