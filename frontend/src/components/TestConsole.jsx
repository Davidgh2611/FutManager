import { useState } from 'react';
import { getTestResults } from '../services/api';

export default function TestConsole() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const runTests = async () => {
    try {
      setLoading(true);
      setError(null);
      setResults(null);
      const res = await getTestResults();
      setResults(res.data);
    } catch (err) {
      setError('Error al ejecutar los tests. Asegúrate de que el backend esté en ejecución.');
      console.error('Error ejecutando tests:', err);
    } finally {
      setLoading(false);
    }
  };

  const allPassed = results && results.failed === 0;

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">🧪 Consola de Calidad</h1>
          <p className="text-gray-400 mt-1">Ejecuta y visualiza los tests unitarios del backend</p>
        </div>
        <button
          onClick={runTests}
          disabled={loading}
          className={`px-6 py-3 font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 ${
            loading
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-violet-500 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/25'
          }`}
        >
          {loading ? '⏳ Ejecutando...' : '▶️ Ejecutar Tests'}
        </button>
      </div>

      {/* Loading Spinner */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-400 animate-pulse">Ejecutando suite de pruebas...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 text-center animate-fade-in">
          <div className="text-4xl mb-3">❌</div>
          <p className="text-red-400 font-medium">{error}</p>
        </div>
      )}

      {/* Results */}
      {results && !loading && (
        <div className="space-y-6 animate-slide-up">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-fut-card border border-fut-border rounded-2xl p-5 text-center">
              <div className="text-3xl font-black text-white">{results.total}</div>
              <div className="text-sm text-gray-400 mt-1">Tests Totales</div>
            </div>
            <div className={`rounded-2xl p-5 text-center border ${results.success > 0 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-fut-card border-fut-border'}`}>
              <div className={`text-3xl font-black ${results.success > 0 ? 'text-emerald-400' : 'text-gray-500'}`}>{results.success}</div>
              <div className="text-sm text-gray-400 mt-1">✅ Exitosos</div>
            </div>
            <div className={`rounded-2xl p-5 text-center border ${results.failed > 0 ? 'bg-red-500/10 border-red-500/30' : 'bg-fut-card border-fut-border'}`}>
              <div className={`text-3xl font-black ${results.failed > 0 ? 'text-red-400' : 'text-gray-500'}`}>{results.failed}</div>
              <div className="text-sm text-gray-400 mt-1">❌ Fallidos</div>
            </div>
          </div>

          {/* Status Banner */}
          {allPassed ? (
            <div className="bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/30 rounded-2xl p-6 text-center animate-pulse-glow">
              <div className="text-5xl mb-3">🎉</div>
              <h2 className="text-2xl font-bold text-emerald-400 mb-1">¡Todos los tests han pasado!</h2>
              <p className="text-gray-400">La suite de pruebas está en verde. El código es estable.</p>
            </div>
          ) : (
            <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-red-400 mb-4">⚠️ Detalles de Fallos</h3>
              <div className="space-y-3">
                {results.failuresDetails?.map((f, i) => (
                  <div key={i} className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="font-medium text-red-300 text-sm mb-1">❌ {f.test}</div>
                    <div className="text-xs text-red-400/70 font-mono break-all">{f.message}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Initial state */}
      {!results && !loading && !error && (
        <div className="text-center py-16 text-gray-500">
          <div className="text-5xl mb-4">🔬</div>
          <p className="text-lg">Presiona el botón para ejecutar los tests</p>
          <p className="text-sm mt-1">Se invocarán las pruebas JUnit 5 del backend</p>
        </div>
      )}
    </div>
  );
}
