package com.futmanager.backend.entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "jugadores")
public class Jugador {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nombre;

    @Column(nullable = false)
    private String posicion;

    @Column(nullable = false)
    private int media;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "equipo_id")
    @JsonBackReference
    private Equipo equipo;

    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "carta_fut_id")
    private CartaFUT cartaFUT;

    // Transient field to expose equipo info in JSON
    @Transient
    private Long equipoId;

    @Transient
    private String equipoNombre;

    public Jugador() {}

    public Jugador(String nombre, String posicion, int media) {
        this.nombre = nombre;
        this.posicion = posicion;
        this.media = media;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public String getPosicion() { return posicion; }
    public void setPosicion(String posicion) { this.posicion = posicion; }

    public int getMedia() { return media; }
    public void setMedia(int media) { this.media = media; }

    public Equipo getEquipo() { return equipo; }
    public void setEquipo(Equipo equipo) { this.equipo = equipo; }

    public CartaFUT getCartaFUT() { return cartaFUT; }
    public void setCartaFUT(CartaFUT cartaFUT) { this.cartaFUT = cartaFUT; }

    public Long getEquipoId() {
        return equipo != null ? equipo.getId() : equipoId;
    }
    public void setEquipoId(Long equipoId) { this.equipoId = equipoId; }

    public String getEquipoNombre() {
        return equipo != null ? equipo.getNombre() : equipoNombre;
    }
    public void setEquipoNombre(String equipoNombre) { this.equipoNombre = equipoNombre; }
}
