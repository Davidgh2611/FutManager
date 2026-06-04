import { useState, useEffect } from 'react';
import { getEquipos, createEquipo, updateEquipo, deleteEquipo } from '../services/api';

export default function Equipos() {
  const [equipos, setEquipos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ nombre: '', estadio: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => { fetchEquipos(); }, []);

  const fetchEquipos = async () => {
    try {
      setLoading(true);
      const res = await getEquipos();
      setEquipos(res.data);
    } catch (err) {
      console.error('Error cargando equipos:', err);
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      if (editingId) {
        await updateEquipo(editingId, form);
      } else {
        await createEquipo(form);
      }
      resetForm();
      fetchEquipos();
    } catch (err) {
      console.error('Error guardando equipo:', err);
    }
  };

  const handleEdit = (equipo) => {
    setForm({ nombre: equipo.nombre, estadio: equipo.estadio || '' });
    setEditingId(equipo.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este equipo?')) return;
    try {
      await deleteEquipo(id);
      fetchEquipos();
    } catch (err) {
      console.error('Error eliminando equipo:', err);
    }
  };

  const resetForm = () => {
    setForm({ nombre: '', estadio: '' });
    setEditingId(null);
    setShowForm(false);
    setErrors({});
  };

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
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">⚽ Equipos</h1>
          <p className="text-gray-400 mt-1">Gestiona los equipos de tu liga</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(!showForm); }}
          className="px-5 py-2.5 bg-gradient-to-r from-fut-accent to-emerald-400 text-fut-bg font-semibold rounded-xl hover:shadow-lg hover:shadow-fut-accent/25 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          {showForm ? '✕ Cancelar' : '+ Nuevo Equipo'}
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-fut-card border border-fut-border rounded-2xl p-6 mb-8 animate-slide-up">
          <h2 className="text-lg font-semibold text-white mb-4">
            {editingId ? '✏️ Editar Equipo' : '➕ Crear Equipo'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Nombre *</label>
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className={`w-full px-4 py-2.5 bg-fut-surface border ${errors.nombre ? 'border-red-500' : 'border-fut-border'} rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-fut-accent focus:ring-1 focus:ring-fut-accent/50 transition-all`}
                placeholder="Nombre del equipo"
              />
              {errors.nombre && <p className="text-red-400 text-xs mt-1">{errors.nombre}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1">Estadio</label>
              <input
                type="text"
                value={form.estadio}
                onChange={(e) => setForm({ ...form, estadio: e.target.value })}
                className="w-full px-4 py-2.5 bg-fut-surface border border-fut-border rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-fut-accent focus:ring-1 focus:ring-fut-accent/50 transition-all"
                placeholder="Nombre del estadio"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                className="px-6 py-2.5 bg-fut-accent text-fut-bg font-semibold rounded-xl hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95"
              >
                {editingId ? 'Actualizar' : 'Crear'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2.5 bg-fut-surface border border-fut-border text-gray-300 rounded-xl hover:bg-white/5 transition-all"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid */}
      {equipos.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-5xl mb-4">🏟️</div>
          <p className="text-lg">No hay equipos registrados aún.</p>
          <p className="text-sm mt-1">Crea el primero usando el botón de arriba.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {equipos.map((equipo, i) => (
            <div
              key={equipo.id}
              className="group bg-fut-card border border-fut-border rounded-2xl p-5 hover:border-fut-accent/30 hover:shadow-lg hover:shadow-fut-accent/5 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-fut-accent/20 to-emerald-500/10 rounded-xl flex items-center justify-center text-2xl">
                    🏟️
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg group-hover:text-fut-accent transition-colors">
                      {equipo.nombre}
                    </h3>
                    <p className="text-gray-500 text-sm">{equipo.estadio || 'Sin estadio'}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-gray-500 bg-fut-surface px-3 py-1 rounded-full">
                  {equipo.jugadores?.length || 0} jugadores
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(equipo)}
                    className="p-2 text-gray-400 hover:text-yellow-400 hover:bg-yellow-400/10 rounded-lg transition-all"
                    title="Editar"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDelete(equipo.id)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                    title="Eliminar"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
