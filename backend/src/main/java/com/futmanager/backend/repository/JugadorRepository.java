package com.futmanager.backend.repository;

import com.futmanager.backend.entity.Jugador;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JugadorRepository extends JpaRepository<Jugador, Long> {
    List<Jugador> findByPosicion(String posicion);
    List<Jugador> findByMediaGreaterThanEqual(int media);
    List<Jugador> findByPosicionAndMediaGreaterThanEqual(String posicion, int media);
}
