import { atouts } from '@/app/data/content'

export default function About() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">Ce que 5 ans de design m&apos;ont appris à tester</h2>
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