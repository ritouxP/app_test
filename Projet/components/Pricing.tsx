import { FiCheck } from 'react-icons/fi'

export default function Pricing() {
  const plans = [
    {
      name: 'Gratuit',
      price: '0',
      period: 'pour toujours',
      description: 'Parfait pour tester RoadMate',
      features: [
        '1 itinéraire par mois',
        'Carte interactive',
        'Suggestions de lieux',
        'Estimation budget basique',
        'Support communauté',
      ],
      cta: 'Commencer gratuitement',
      highlighted: false,
    },
    {
      name: 'Premium',
      price: '5',
      period: '/mois',
      description: 'Pour les voyageurs réguliers',
      features: [
        'Itinéraires illimités',
        'Cartes hors ligne',
        'Météo détaillée',
        'Réservations intégrées',
        'Export PDF/Mobile',
        'Suggestions personnalisées',
        'Support prioritaire',
        'Sans publicité',
      ],
      cta: 'Essayer 7 jours gratuits',
      highlighted: true,
      badge: 'Le plus populaire',
    },
  ]

  return (
    <section id="prix" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choisis ton plan
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Commence gratuitement, passe à Premium quand tu es prêt
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-primary-500 to-adventure-500 text-white shadow-2xl transform scale-105'
                  : 'bg-white border-2 border-gray-200'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <div className="mb-6">
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    plan.highlighted ? 'text-white' : 'text-gray-900'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={plan.highlighted ? 'text-white/90' : 'text-gray-600'}
                >
                  {plan.description}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline">
                  <span
                    className={`text-5xl font-bold ${
                      plan.highlighted ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {plan.price}€
                  </span>
                  <span
                    className={`ml-2 ${
                      plan.highlighted ? 'text-white/80' : 'text-gray-600'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start space-x-3">
                    <FiCheck
                      className={`mt-1 flex-shrink-0 ${
                        plan.highlighted ? 'text-white' : 'text-adventure-500'
                      }`}
                      size={20}
                    />
                    <span
                      className={plan.highlighted ? 'text-white/90' : 'text-gray-700'}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                className={`w-full py-4 rounded-xl font-semibold text-lg transition transform hover:scale-105 ${
                  plan.highlighted
                    ? 'bg-white text-primary-600 hover:bg-gray-100 shadow-xl'
                    : 'bg-primary-500 text-white hover:bg-primary-600'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-12">
          <p className="text-gray-600">
            💚 <span className="font-semibold">Satisfait ou remboursé</span> sous 30 jours
          </p>
        </div>
      </div>
    </section>
  )
}

