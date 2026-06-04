package com.futmanager.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "cartas_fut")
public class CartaFUT {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int ritmo;
    private int tiro;
    private int pase;
    private int regate;
    private int defensa;
    private int fisico;

    public CartaFUT() {}

    public CartaFUT(int ritmo, int tiro, int pase, int regate, int defensa, int fisico) {
        this.ritmo = ritmo;
        this.tiro = tiro;
        this.pase = pase;
        this.regate = regate;
        this.defensa = defensa;
        this.fisico = fisico;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public int getRitmo() { return ritmo; }
    public void setRitmo(int ritmo) { this.ritmo = ritmo; }

    public int getTiro() { return tiro; }
    public void setTiro(int tiro) { this.tiro = tiro; }

    public int getPase() { return pase; }
    public void setPase(int pase) { this.pase = pase; }

    public int getRegate() { return regate; }
    public void setRegate(int regate) { this.regate = regate; }

    public int getDefensa() { return defensa; }
    public void setDefensa(int defensa) { this.defensa = defensa; }

    public int getFisico() { return fisico; }
    public void setFisico(int fisico) { this.fisico = fisico; }
}
