const categories = [
  {
    titre: "Test & Automatisation",
    icone: "🧪",
    skills: ["Playwright", "Selenium", "GitHub Actions", "Squash", "X-Ray"],
    couleur: "from-emerald-950/80 to-gray-950/80",
    bordure: "border-emerald-800/30",
    accent: "text-emerald-400",
  },
  {
    titre: "API & Dev",
    icone: "⚡",
    skills: ["Postman", "Swagger", "Python", "JavaScript", "TypeScript"],
    couleur: "from-amber-950/80 to-gray-950/80",
    bordure: "border-amber-800/30",
    accent: "text-amber-400",
  },
  {
    titre: "Suivi & Gestion",
    icone: "📋",
    skills: ["Jira", "Confluence", "Venezia"],
    couleur: "from-blue-950/80 to-gray-950/80",
    bordure: "border-blue-800/30",
    accent: "text-blue-400",
  },
  {
    titre: "Base de donnees",
    icone: "🗄️",
    skills: ["SQL", "PgAdmin"],
    couleur: "from-rose-950/80 to-gray-950/80",
    bordure: "border-rose-800/30",
    accent: "text-rose-400",
  },
  {
    titre: "Design",
    icone: "🎨",
    skills: ["Figma", "FigJam", "Miro"],
    couleur: "from-violet-950/80 to-gray-950/80",
    bordure: "border-violet-800/30",
    accent: "text-violet-400",
  },
]

export default function Stack() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-16 text-center">Stack technique</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((cat, i) => (
          <div
            key={i}
            className={`relative rounded-3xl border ${cat.bordure} bg-gradient-to-br ${cat.couleur} backdrop-blur-xl overflow-hidden`}
          >
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl" />
            <div className="relative p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{cat.icone}</span>
                <h3 className={`font-bold text-lg ${cat.accent}`}>{cat.titre}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s, j) => (
                  <span
                    key={j}
                    className="text-xs bg-black/20 border border-white/10 rounded-full px-3 py-1 text-gray-300 backdrop-blur-sm"
                  >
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