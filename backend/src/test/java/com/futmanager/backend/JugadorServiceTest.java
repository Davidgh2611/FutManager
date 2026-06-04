package com.futmanager.backend;

import com.futmanager.backend.entity.Jugador;
import com.futmanager.backend.repository.EquipoRepository;
import com.futmanager.backend.repository.JugadorRepository;
import com.futmanager.backend.service.JugadorService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("Service Layer Tests")
class JugadorServiceTest {

    @Mock
    private JugadorRepository jugadorRepository;

    @Mock
    private EquipoRepository equipoRepository;

    @InjectMocks
    private JugadorService jugadorService;

    private Jugador jugadorExistente;

    @BeforeEach
    void setUp() {
        jugadorExistente = new Jugador("Cristiano Ronaldo", "Delantero", 90);
        jugadorExistente.setId(1L);
    }

    @Test
    @DisplayName("Debe actualizar la media de un jugador correctamente")
    void testUpdateMedia() {
        Jugador updatedData = new Jugador("Cristiano Ronaldo", "Delantero", 88);

        when(jugadorRepository.findById(1L)).thenReturn(Optional.of(jugadorExistente));
        when(jugadorRepository.save(any(Jugador.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Jugador result = jugadorService.update(1L, updatedData);

        assertEquals(88, result.getMedia());
        verify(jugadorRepository).save(any(Jugador.class));
    }

    @Test
    @DisplayName("Debe eliminar un jugador existente")
    void testDeleteJugador() {
        when(jugadorRepository.existsById(1L)).thenReturn(true);
        doNothing().when(jugadorRepository).deleteById(1L);

        assertDoesNotThrow(() -> jugadorService.deleteById(1L));
        verify(jugadorRepository).deleteById(1L);
    }

    @Test
    @DisplayName("Debe lanzar IllegalArgumentException si la media está fuera de rango")
    void testSaveJugadorMediaFueraDeRango() {
        Jugador jugadorInvalido = new Jugador("Jugador Invalido", "Portero", 150);

        assertThrows(IllegalArgumentException.class, () -> jugadorService.save(jugadorInvalido));
        verify(jugadorRepository, never()).save(any());
    }
}
