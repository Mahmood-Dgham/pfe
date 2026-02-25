package service;


import entity.Candidat;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import repository.CandidatRepository;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CandidatService {

    private final CandidatRepository repository;

    public List<Candidat> getAll() {
        return repository.findAll();
    }

    public void acceptCandidate(Long id) {
        Candidat c = repository.findById(id).orElseThrow();
        c.setStatus("accepted");
        repository.save(c);
    }
}