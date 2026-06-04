import { useState, useEffect } from 'react';
import { getJugadores, createJugador, updateJugador, deleteJugador, getEquipos } from '../services/api';

const getCardTier = (media) => {
  if (media >= 80) return { name: 'ORO', gradient: 'from-yellow-500 via-amber-400 to-yellow-600', bg: 'bg-gradient-to-br from-yellow-900/30 to-amber-900/20', border: 'border-yellow-500/40', text: 'text-yellow-400', glow: 'shadow-yellow-500/20' };
  if (media >= 65) return { name: 'PLATA', gradient: 'from-gray-300 via-slate-200 to-gray-400', bg: 'bg-gradient-to-br from-gray-700/30 to-slate-800/20', border: 'border-gray-400/40', text: 'text-gray-300', glow: 'shadow-gray-400/20' };
  return { name: 'BRONCE', gradient: 'from-orange-700 via-amber-700 to-orange-800', bg: 'bg-gradient-to-br from-orange-900/30 to-amber-900/20', border: 'border-orange-500/40', text: 'text-orange-400', glow: 'shadow-orange-500/20' };
};

function FUTCard({ jugador, onEdit, onDelete }) {
  const tier = getCardTier(jugador.media);
  const carta = jugador.cartaFUT || {};

  return (
    <div className={`group relative ${tier.bg} border ${tier.border} rounded-2xl overflow-hidden hover:shadow-xl ${tier.glow} transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1`}>
      {/* Tier Badge */}
      <div className={`absolute top-3 right-3 px-2 py-0.5 bg-gradient-to-r ${tier.gradient} text-xs font-bold text-black rounded-full`}>
        {tier.name}
      </div>

      {/* Player Header */}
      <div className="p-5 pb-3">
        <div className="flex items-center gap-3 mb-3">
          <div className={`w-14 h-14 bg-gradient-to-br ${tier.gradient} rounded-xl flex items-center justify-center text-2xl font-black text-black shadow-lg`}>
            {jugador.media}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-white text-lg truncate">{jugador.nombre}</h3>
            <p className={`text-sm font-medium ${tier.text}`}>{jugador.posicion}</p>
            {jugador.equipoNombre && (
              <p className="text-xs text-gray-500 truncate">{jugador.equipoNombre}</p>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-1.5 mt-3">
          {[
            { label: 'RIT', value: carta.ritmo },
            { label: 'TIR', value: carta.tiro },
            { label: 'PAS', value: carta.pase },
            { label: 'REG', value: carta.regate },
            { label: 'DEF', value: carta.defensa },
            { label: 'FÍS', value: carta.fisico },
          ].map(stat => (
            <div key={stat.label} className="bg-black/30 rounded-lg px-2 py-1.5 text-center">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider">{stat.label}</div>
              <div className={`text-sm font-bold ${tier.text}`}>{stat.value ?? '—'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex border-t border-white/5">
        <button
          onClick={() => onEdit(jugador)}
          className="flex-1 py-2.5 text-center text-sm text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/5 transition-all font-medium"
        >
          ✏️ Editar
        </button>
        <div className="w-px bg-white/5"></div>
        <button
          onClick={() => onDelete(jugador.id)}
          className="flex-1 py-2.5 text-center text-sm text-gray-400 hover:text-red-400 hover:bg-red-400/5 transition-all font-medium"
        >
          🗑️ Eliminar
        </button>
      </div>
    </div>
  );
}

export default function Jugadores() {
  const [jugadores, setJugadores] = useState([]);
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [filterPosicion, setFilterPosicion] = useState('');
  const [filterMedia, setFilterMedia] = useState('');
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    nombre: '', posicion: '', media: '',
    equipoId: '',
    cartaFUT: { ritmo: '', tiro: '', pase: '', regate: '', defensa: '', fisico: '' }
  });

  useEffect(() => {
    fetchJugadores();
    fetchEquipos();
  }, []);

  const fetchJugadores = async (posicion, mediaMinima) => {
    try {
      setLoading(true);
      const params = {};
      if (posicion) params.posicion = posicion;
      if (mediaMinima) params.mediaMinima = mediaMinima;
      const res = await getJugadores(params);
      setJugadores(res.data);
    } catch (err) {
      console.error('Error cargando jugadores:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEquipos = async () => {
    try {
      const res = await getEquipos();
      setEquipos(res.data);
    } catch (err) {
      console.error('Error cargando equipos:', err);
    }
  };

  const handleFilter = () => {
    fetchJugadores(filterPosicion || undefined, filterMedia || undefined);
  };

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = 'Obligatorio';
    if (!form.posicion.trim()) newErrors.posicion = 'Obligatorio';
    const media = parseInt(form.media);
    if (isNaN(media) || media < 0 || media > 99) newErrors.media = 'Entre 0 y 99';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const data = {
        nombre: form.nombre,
        posicion: form.posicion,
        media: parseInt(form.media),
        equipoId: form.equipoId ? parseInt(form.equipoId) : null,
        cartaFUT: {
          ritmo: parseInt(form.cartaFUT.ritmo) || 0,
          tiro: parseInt(form.cartaFUT.tiro) || 0,
          pase: parseInt(form.cartaFUT.pase) || 0,
          regate: parseInt(form.cartaFUT.regate) || 0,
          defensa: parseInt(form.cartaFUT.defensa) || 0,
          fisico: parseInt(form.cartaFUT.fisico) || 0,
        }
      };
      if (editingId) {
        await updateJugador(editingId, data);
      } else {
        await createJugador(data);
      }
      resetForm();
      fetchJugadores(filterPosicion || undefined, filterMedia || undefined);
    } catch (err) {
      console.error('Error guardando jugador:', err);
    }
  };

  const handleEdit = (jugador) => {
    setForm({
      nombre: jugador.nombre,
      posicion: jugador.posicion,
      media: String(jugador.media),
      equipoId: jugador.equipoId ? String(jugador.equipoId) : '',
      cartaFUT: {
        ritmo: String(jugador.cartaFUT?.ritmo || ''),
        tiro: String(jugador.cartaFUT?.tiro || ''),
        pase: String(jugador.cartaFUT?.pase || ''),
        regate: String(jugador.cartaFUT?.regate || ''),
        defensa: String(jugador.cartaFUT?.defensa || ''),
        fisico: String(jugador.cartaFUT?.fisico || ''),
      }
    });
    setEditingId(jugador.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este jugador?')) return;
    try {
      await deleteJugador(id);
      fetchJugadores(filterPosicion || undefined, filterMedia || undefined);
    } catch (err) {
      console.error('Error eliminando jugador:', err);
    }
  };

  const resetForm = () => {
    setForm({ nombre: '', posicion: '', media: '', equipoId: '', cartaFUT: { ritmo: '', tiro: '', pase: '', regate: '', defensa: '', fisico: '' } });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

  const inputClass = (field) =>
    `w-full px-3 py-2.5 bg-fut-surface border ${errors[field] ? 'border-red-500' : 'border-fut-border'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-fut-accent focus:ring-1 focus:ring-fut-accent/50 transition-all text-sm`;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-fut-accent/30 border-t-fut-accent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">🏃 Jugadores</h1>
          <p className="text-gray-400 mt-1">Cartas FUT de tus jugadores</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(!showForm); }}
          className="px-5 py-2.5 bg-gradient-to-r from-fut-accent to-emerald-400 text-fut-bg font-semibold rounded-xl hover:shadow-lg hover:shadow-fut-accent/25 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          {showForm ? '✕ Cancelar' : '+ Nuevo Jugador'}
        </button>
      </div>

      {/* Filters */}
      <div className="bg-fut-card border border-fut-border rounded-2xl p-4 mb-6 flex flex-wrap gap-3 items-end">
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Posición</label>
          <select
            value={filterPosicion}
            onChange={(e) => setFilterPosicion(e.target.value)}
            className="px-3 py-2 bg-fut-surface border border-fut-border rounded-xl text-white text-sm focus:outline-none focus:border-fut-accent"
          >
            <option value="">Todas</option>
            <option value="Portero">Portero</option>
            <option value="Defensa">Defensa</option>
            <option value="Centrocampista">Centrocampista</option>
            <option value="Delantero">Delantero</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-1">Media mínima</label>
          <input
            type="number"
            min="0"
            max="99"
            value={filterMedia}
            onChange={(e) => setFilterMedia(e.target.value)}
            className="w-24 px-3 py-2 bg-fut-surface border border-fut-border rounded-xl text-white text-sm focus:outline-none focus:border-fut-accent"
            placeholder="0"
          />
        </div>
        <button
          onClick={handleFilter}
          className="px-4 py-2 bg-fut-accent/10 text-fut-accent border border-fut-accent/30 rounded-xl hover:bg-fut-accent/20 transition-all text-sm font-medium"
        >
          🔍 Filtrar
        </button>
        <button
          onClick={() => { setFilterPosicion(''); setFilterMedia(''); fetchJugadores(); }}
          className="px-4 py-2 bg-fut-surface border border-fut-border text-gray-400 rounded-xl hover:bg-white/5 transition-all text-sm"
        >
          Limpiar
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-fut-card border border-fut-border rounded-2xl p-6 mb-8 animate-slide-up">
          <h2 className="text-lg font-semibold text-white mb-4">
            {editingId ? '✏️ Editar Jugador' : '➕ Crear Jugador'}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Nombre *</label>
                <input type="text" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} className={inputClass('nombre')} placeholder="Nombre" />
                {errors.nombre && <p className="text-red-400 text-xs mt-1">{errors.nombre}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Posición *</label>
                <select value={form.posicion} onChange={(e) => setForm({ ...form, posicion: e.target.value })} className={inputClass('posicion')}>
                  <option value="">Seleccionar...</option>
                  <option value="Portero">Portero</option>
                  <option value="Defensa">Defensa</option>
                  <option value="Centrocampista">Centrocampista</option>
                  <option value="Delantero">Delantero</option>
                </select>
                {errors.posicion && <p className="text-red-400 text-xs mt-1">{errors.posicion}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1">Media (0-99) *</label>
                <input type="number" min="0" max="99" value={form.media} onChange={(e) => setForm({ ...form, media: e.target.value })} className={inputClass('media')} placeholder="0" />
                {errors.media && <p className="text-red-400 text-xs mt-1">{errors.media}</p>}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-400 mb-1">Equipo</label>
              <select value={form.equipoId} onChange={(e) => setForm({ ...form, equipoId: e.target.value })} className="w-full md:w-1/3 px-3 py-2.5 bg-fut-surface border border-fut-border rounded-xl text-white text-sm focus:outline-none focus:border-fut-accent">
                <option value="">Sin equipo</option>
                {equipos.map(eq => (
                  <option key={eq.id} value={eq.id}>{eq.nombre}</option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <p className="text-sm font-medium text-gray-300 mb-2">📊 Estadísticas de Carta FUT</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {['ritmo', 'tiro', 'pase', 'regate', 'defensa', 'fisico'].map(stat => (
                  <div key={stat}>
                    <label className="block text-[10px] font-medium text-gray-500 mb-1 uppercase">{stat}</label>
                    <input
                      type="number"
                      min="0"
                      max="99"
                      value={form.cartaFUT[stat]}
                      onChange={(e) => setForm({
                        ...form,
                        cartaFUT: { ...form.cartaFUT, [stat]: e.target.value }
                      })}
                      className="w-full px-3 py-2 bg-fut-surface border border-fut-border rounded-xl text-white text-sm text-center focus:outline-none focus:border-fut-accent"
                      placeholder="0"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button type="submit" className="px-6 py-2.5 bg-fut-accent text-fut-bg font-semibold rounded-xl hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95">
                {editingId ? 'Actualizar' : 'Crear'}
              </button>
              <button type="button" onClick={resetForm} className="px-6 py-2.5 bg-fut-surface border border-fut-border text-gray-300 rounded-xl hover:bg-white/5 transition-all">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Cards Grid */}
      {jugadores.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-5xl mb-4">🃏</div>
          <p className="text-lg">No hay jugadores registrados.</p>
          <p className="text-sm mt-1">Crea el primero para ver su carta FUT.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {jugadores.map((j, i) => (
            <div key={j.id} className="animate-slide-up" style={{ animationDelay: `${i * 60}ms` }}>
              <FUTCard jugador={j} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
