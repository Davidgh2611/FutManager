package com.futmanager.backend;

import com.futmanager.backend.controller.JugadorController;
import com.futmanager.backend.service.JugadorService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(JugadorController.class)
@DisplayName("Controller Layer Tests")
class JugadorControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private JugadorService jugadorService;

    @Test
    @DisplayName("Debe devolver 404 al buscar un recurso inexistente")
    void testGetJugadorNotFound() throws Exception {
        when(jugadorService.findById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/jugadores/999"))
                .andExpect(status().isNotFound());
    }
}
