import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// ---- Equipos ----
export const getEquipos = () => API.get('/equipos');
export const getEquipo = (id) => API.get(`/equipos/${id}`);
export const createEquipo = (data) => API.post('/equipos', data);
export const updateEquipo = (id, data) => API.put(`/equipos/${id}`, data);
export const deleteEquipo = (id) => API.delete(`/equipos/${id}`);

// ---- Jugadores ----
export const getJugadores = (params) => API.get('/jugadores', { params });
export const getJugador = (id) => API.get(`/jugadores/${id}`);
export const createJugador = (data) => API.post('/jugadores', data);
export const updateJugador = (id, data) => API.put(`/jugadores/${id}`, data);
export const deleteJugador = (id) => API.delete(`/jugadores/${id}`);

// ---- Test Results ----
export const getTestResults = () => API.get('/test-results');
