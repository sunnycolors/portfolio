import Grid from './Grid'

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 relative overflow-hidden">
      <Grid />

      {/* Gradient de fond */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center">

        {/* Badge disponible */}
        <div className="inline-flex items-center gap-2 border border-green-500/30 bg-green-500/10 rounded-full px-4 py-1.5 mb-8 mx-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-green-400 text-xs font-medium">Disponible pour de nouvelles opportunites</span>
        </div>

        {/* Titre */}
        <h1 className="text-7xl md:text-9xl font-semibold leading-none tracking-tight mb-6">
          Karl<br />
          <span className="text-gray-400">
            Chareyre
          </span>
        </h1>

        {/* Sous titre */}
        <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-3 leading-relaxed">
          QA Engineer avec un oeil UX — je teste les parcours, pas juste les specs.
        </p>

        {/* Tag */}
        <p className="text-sm uppercase tracking-[0.3em] text-gray-600 mb-10">
          QA Engineer · Paris
        </p>

        {/* Boutons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#cases"
            className="bg-white text-black hover:bg-gray-200 px-6 py-3 rounded-full font-medium transition text-center"
          >
            Voir mes missions
          </a>
          <a
            href="mailto:karlchareyre@gmail.com"
            className="border border-gray-700 hover:border-gray-400 px-6 py-3 rounded-full font-medium transition text-center"
          >
            Me contacter
          </a>
        </div>
      </div>
    </section>
  )
}