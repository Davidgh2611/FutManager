package com.futmanager.backend;

import com.futmanager.backend.entity.Jugador;
import com.futmanager.backend.repository.JugadorRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@DisplayName("Repository / Entity Tests")
class JugadorRepositoryTest {

    @Autowired
    private JugadorRepository jugadorRepository;

    @Test
    @DisplayName("Debe persistir y recuperar un Jugador por ID correctamente")
    void testPersistAndRetrieveJugador() {
        Jugador jugador = new Jugador("Lionel Messi", "Delantero", 93);
        Jugador saved = jugadorRepository.save(jugador);

        assertNotNull(saved.getId());

        Optional<Jugador> found = jugadorRepository.findById(saved.getId());
        assertTrue(found.isPresent());
        assertEquals("Lionel Messi", found.get().getNombre());
        assertEquals("Delantero", found.get().getPosicion());
        assertEquals(93, found.get().getMedia());
    }
}
