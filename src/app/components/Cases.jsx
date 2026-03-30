const cases = [
    {
    id: 1,
    periode: "Sept. 2025 – En poste",
    entreprise: "Sogeti · Mission DGFIP",
    titre: "Consultant Testeur Fonctionnel",
    description: "Flux inter-applicatifs · Prelevement a la source",
    couleur: "from-blue-950/80 to-gray-950/80",
    bordure: "border-blue-800/30",
    accent: "text-blue-400",
    metrics: [
      { valeur: "0", label: "Anomalie bloquante" },
      { valeur: "-75%", label: "Preparation campagnes" },
      { valeur: "-60%", label: "Erreurs donnees" },
    ],
    stack: ["SQL", "PgAdmin", "Jira", "Confluence"],
  },
  {
    id: 2,
    periode: "Avr. 2025 – Sept. 2025",
    entreprise: "Sogeti · SogetiLabs",
    titre: "Quality Analyst Automation",
    description: "Plateforme de reconnaissance d'images · Faune maritime",
    couleur: "from-emerald-950/80 to-gray-950/80",
    bordure: "border-emerald-800/30",
    accent: "text-emerald-400",
    metrics: [
      { valeur: "100%", label: "User Stories couvertes" },
      { valeur: "-30%", label: "Temps d'execution" },
      { valeur: "3", label: "Anomalies critiques" },
    ],
    stack: ["Playwright", "Squash", "Jira", "Azure"],
  }
]

export default function Cases() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-16 text-center">Mes missions</h2>
      <div className="flex flex-col gap-6">
        {cases.map((c) => (
          <div
            key={c.id}
            className={`relative rounded-3xl border ${c.bordure} bg-gradient-to-br ${c.couleur} backdrop-blur-xl overflow-hidden`}
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl" />

            <div className="relative p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className={`text-xs font-medium uppercase tracking-widest ${c.accent} mb-2`}>
                    {c.periode}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-1">{c.titre}</h3>
                  <p className="text-sm text-gray-400">{c.entreprise}</p>
                  <p className="text-sm text-gray-500 mt-1">{c.description}</p>
                </div>
              </div>

              {/* Separateur */}
              <div className="border-t border-white/5 mb-6" />

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {c.metrics.map((m, i) => (
                  <div key={i} className="bg-black/20 backdrop-blur-sm rounded-2xl p-4 text-center border border-white/5">
                    <p className={`text-2xl font-black ${c.accent}`}>{m.valeur}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-tight">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Stack */}
              <div className="flex gap-2 flex-wrap">
                {c.stack.map((s, i) => (
                  <span key={i} className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1 text-gray-400">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}