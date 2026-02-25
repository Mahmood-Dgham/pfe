package controller;


import entity.Candidat;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import service.CandidatService;

import java.util.List;

@RestController
@RequestMapping("/api/candidates")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor

public class CondidatController {
    private final CandidatService service;

    @GetMapping
    public List<Candidat> getCandidates() {
        return service.getAll();
    }

    @PutMapping("/{id}/accept")
    public void accept(@PathVariable Long id) {
        service.acceptCandidate(id);
    }
}

