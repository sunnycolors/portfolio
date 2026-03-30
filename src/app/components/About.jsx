const atouts = [
  {
    icone: "🎨",
    titre: "Background UX",
    description: "5 ans a concevoir des parcours utilisateurs. Je vois les bugs la ou un UX designer voit un friction point.",
    couleur: "from-amber-950/80 to-gray-950/80",
    bordure: "border-amber-800/30",
    accent: "text-amber-400",
  },
  {
    icone: "🔍",
    titre: "Lecture produit",
    description: "La ou un testeur voit une spec a valider, je vois un parcours a challenger. Je teste le produit, pas juste le ticket.",
    couleur: "from-violet-950/80 to-gray-950/80",
    bordure: "border-violet-800/30",
    accent: "text-violet-400",
  },
  {
    icone: "⚙️",
    titre: "Automatisation",
    description: "ISTQB CTAL-TAE, Playwright, GitHub Actions. J'automatise ce qui peut l'etre pour me concentrer sur ce qui compte.",
    couleur: "from-blue-950/80 to-gray-950/80",
    bordure: "border-blue-800/30",
    accent: "text-blue-400",
  },
]

export default function About() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">Pourquoi je suis different</h2>
      <p className="text-gray-400 text-center mb-16 max-w-lg mx-auto">
        5 ans de background UX reconverti QA — j&apos;apporte une lecture produit que les testeurs purs n&apos;ont pas.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {atouts.map((a, i) => (
          <div
            key={i}
            className={`relative rounded-3xl border ${a.bordure} bg-gradient-to-br ${a.couleur} backdrop-blur-xl overflow-hidden`}
          >
            <div className="absolute inset-0 bg-white/[0.02] rounded-3xl" />
            <div className="relative p-8">
              <p className="text-3xl mb-4">{a.icone}</p>
              <h3 className={`font-bold text-lg mb-3 ${a.accent}`}>{a.titre}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{a.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}