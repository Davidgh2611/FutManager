package com.futmanager.backend.service;

import com.futmanager.backend.entity.Equipo;
import com.futmanager.backend.repository.EquipoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EquipoService {

    private final EquipoRepository equipoRepository;

    public EquipoService(EquipoRepository equipoRepository) {
        this.equipoRepository = equipoRepository;
    }

    public List<Equipo> findAll() {
        return equipoRepository.findAll();
    }

    public Optional<Equipo> findById(Long id) {
        return equipoRepository.findById(id);
    }

    public Equipo save(Equipo equipo) {
        if (equipo.getNombre() == null || equipo.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre del equipo es obligatorio");
        }
        return equipoRepository.save(equipo);
    }

    public Equipo update(Long id, Equipo equipoDetails) {
        Equipo equipo = equipoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipo no encontrado con id: " + id));

        if (equipoDetails.getNombre() == null || equipoDetails.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre del equipo es obligatorio");
        }

        equipo.setNombre(equipoDetails.getNombre());
        equipo.setEstadio(equipoDetails.getEstadio());
        return equipoRepository.save(equipo);
    }

    public void deleteById(Long id) {
        if (!equipoRepository.existsById(id)) {
            throw new RuntimeException("Equipo no encontrado con id: " + id);
        }
        equipoRepository.deleteById(id);
    }
}
