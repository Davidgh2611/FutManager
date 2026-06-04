import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="animate-fade-in text-center max-w-4xl mx-auto py-12">
      <div className="mb-12">
        <h1 className="text-5xl font-black mb-4">
          <span className="bg-gradient-to-r from-fut-accent to-emerald-400 bg-clip-text text-transparent">
            Gestión Integral
          </span>
          <br className="sm:hidden" />
          <span className="text-white"> de tu Club</span>
        </h1>
        <p className="text-xl text-gray-400">
          Controla tus equipos, administra a tus estrellas y visualiza su rendimiento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
        {/* Teams Card */}
        <Link to="/equipos" className="group rounded-3xl bg-fut-card border border-fut-border p-8 hover:border-fut-accent hover:shadow-[0_0_30px_rgba(0,229,160,0.15)] transition-all duration-300">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-fut-accent/20 to-emerald-500/10 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">
            🏟️
          </div>
          <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-fut-accent transition-colors">
            Equipos
          </h2>
          <p className="text-gray-400 text-sm">
            Crea clubes, inscribe a tus escuadras y mantén la liga organizada.
          </p>
        </Link>

        {/* Players Card */}
        <Link to="/jugadores" className="group rounded-3xl bg-fut-card border border-fut-border p-8 hover:border-violet-400 hover:shadow-[0_0_30px_rgba(167,139,250,0.15)] transition-all duration-300">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-violet-500/20 to-purple-500/10 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:scale-110 transition-transform">
            🃏
          </div>
          <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-violet-400 transition-colors">
            Jugadores
          </h2>
          <p className="text-gray-400 text-sm">
            Descubre cartas FUT, asgina valoraciones y ficha nuevas promesas.
          </p>
        </Link>

        {/* Tests Card */}
        <Link to="/tests" className="md:col-span-2 group rounded-3xl bg-fut-card border border-fut-border p-8 hover:border-blue-400 hover:shadow-[0_0_30px_rgba(96,165,250,0.15)] transition-all duration-300 flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/10 rounded-2xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform shrink-0">
            🧪
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
              Consola de Calidad
            </h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto md:mx-0">
              Asegura que tu aplicación funcione correctamente ejecutando 
              la suite de casos de prueba del backend en tiempo real.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
