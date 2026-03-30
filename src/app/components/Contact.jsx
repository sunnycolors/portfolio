const liens = [
  {
    label: "Email",
    valeur: "karlchareyre@gmail.com",
    href: "mailto:karlchareyre@gmail.com",
    icone: "✉️",
    couleur: "from-amber-950/80 to-gray-950/80",
    bordure: "border-amber-800/30",
    accent: "text-amber-400",
  },
  {
    label: "LinkedIn",
    valeur: "linkedin.com/in/karlchareyre",
    href: "https://linkedin.com/in/karlchareyre",
    icone: "💼",
    couleur: "from-blue-950/80 to-gray-950/80",
    bordure: "border-blue-800/30",
    accent: "text-blue-400",
  },
  {
    label: "GitHub",
    valeur: "github.com/sunnycolors",
    href: "https://github.com/sunnycolors",
    icone: "🐙",
    couleur: "from-violet-950/80 to-gray-950/80",
    bordure: "border-violet-800/30",
    accent: "text-violet-400",
  },
]

export default function Contact() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">On se parle ?</h2>
      <p className="text-gray-400 text-center mb-16 max-w-md">
        Ouvert aux opportunites QA en startup ou produit SaaS a Paris.
      </p>
      <div className="flex flex-col gap-4 w-full max-w-lg">
        {liens.map((l, i) => (
          <a
            key={i}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`relative rounded-3xl border ${l.bordure} bg-gradient-to-br ${l.couleur} backdrop-blur-xl overflow-hidden group transition-all hover:scale-[1.02]`}
          >
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl" />
            <div className="relative p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl">{l.icone}</span>
                <div>
                  <p className={`text-xs font-medium uppercase tracking-widest ${l.accent} mb-1`}>
                    {l.label}
                  </p>
                  <p className="text-sm text-gray-300 font-medium">{l.valeur}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 text-sm group-hover:border-white/20 transition">
                →
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* Footer */}
      <p className="text-gray-600 text-xs mt-16">
        Karl Chareyre · QA Engineer · Paris 2026
      </p>
    </section>
  )
}