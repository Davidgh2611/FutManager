package com.futmanager.backend.service;

import com.futmanager.backend.entity.Equipo;
import com.futmanager.backend.entity.Jugador;
import com.futmanager.backend.repository.EquipoRepository;
import com.futmanager.backend.repository.JugadorRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class JugadorService {

    private final JugadorRepository jugadorRepository;
    private final EquipoRepository equipoRepository;

    public JugadorService(JugadorRepository jugadorRepository, EquipoRepository equipoRepository) {
        this.jugadorRepository = jugadorRepository;
        this.equipoRepository = equipoRepository;
    }

    public List<Jugador> findAll() {
        return jugadorRepository.findAll();
    }

    public Optional<Jugador> findById(Long id) {
        return jugadorRepository.findById(id);
    }

    public List<Jugador> findFiltered(String posicion, Integer mediaMinima) {
        if (posicion != null && mediaMinima != null) {
            return jugadorRepository.findByPosicionAndMediaGreaterThanEqual(posicion, mediaMinima);
        } else if (posicion != null) {
            return jugadorRepository.findByPosicion(posicion);
        } else if (mediaMinima != null) {
            return jugadorRepository.findByMediaGreaterThanEqual(mediaMinima);
        }
        return jugadorRepository.findAll();
    }

    public Jugador save(Jugador jugador) {
        validateJugador(jugador);

        if (jugador.getEquipoId() != null) {
            Equipo equipo = equipoRepository.findById(jugador.getEquipoId())
                    .orElseThrow(() -> new RuntimeException("Equipo no encontrado con id: " + jugador.getEquipoId()));
            jugador.setEquipo(equipo);
        }

        return jugadorRepository.save(jugador);
    }

    public Jugador update(Long id, Jugador jugadorDetails) {
        Jugador jugador = jugadorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Jugador no encontrado con id: " + id));

        validateJugador(jugadorDetails);

        jugador.setNombre(jugadorDetails.getNombre());
        jugador.setPosicion(jugadorDetails.getPosicion());
        jugador.setMedia(jugadorDetails.getMedia());

        if (jugadorDetails.getCartaFUT() != null) {
            if (jugador.getCartaFUT() != null) {
                jugador.getCartaFUT().setRitmo(jugadorDetails.getCartaFUT().getRitmo());
                jugador.getCartaFUT().setTiro(jugadorDetails.getCartaFUT().getTiro());
                jugador.getCartaFUT().setPase(jugadorDetails.getCartaFUT().getPase());
                jugador.getCartaFUT().setRegate(jugadorDetails.getCartaFUT().getRegate());
                jugador.getCartaFUT().setDefensa(jugadorDetails.getCartaFUT().getDefensa());
                jugador.getCartaFUT().setFisico(jugadorDetails.getCartaFUT().getFisico());
            } else {
                jugador.setCartaFUT(jugadorDetails.getCartaFUT());
            }
        }

        if (jugadorDetails.getEquipoId() != null) {
            Equipo equipo = equipoRepository.findById(jugadorDetails.getEquipoId())
                    .orElseThrow(() -> new RuntimeException("Equipo no encontrado"));
            jugador.setEquipo(equipo);
        } else {
            jugador.setEquipo(null);
        }

        return jugadorRepository.save(jugador);
    }

    public void deleteById(Long id) {
        if (!jugadorRepository.existsById(id)) {
            throw new RuntimeException("Jugador no encontrado con id: " + id);
        }
        jugadorRepository.deleteById(id);
    }

    private void validateJugador(Jugador jugador) {
        if (jugador.getNombre() == null || jugador.getNombre().isBlank()) {
            throw new IllegalArgumentException("El nombre del jugador es obligatorio");
        }
        if (jugador.getPosicion() == null || jugador.getPosicion().isBlank()) {
            throw new IllegalArgumentException("La posición del jugador es obligatoria");
        }
        if (jugador.getMedia() < 0 || jugador.getMedia() > 99) {
            throw new IllegalArgumentException("La media debe estar entre 0 y 99");
        }
    }
}
