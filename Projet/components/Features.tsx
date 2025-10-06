import { FiNavigation, FiDollarSign, FiCloud, FiActivity } from 'react-icons/fi'

export default function Features() {
  const features = [
    {
      icon: <FiNavigation className="text-5xl" />,
      title: 'Itinéraires intelligents',
      description: 'Notre IA crée des parcours optimisés en fonction de tes préférences et du temps disponible.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <FiDollarSign className="text-5xl" />,
      title: 'Budget estimé',
      description: 'Obtiens une estimation précise des coûts : essence, hébergements, activités et restaurants.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: <FiCloud className="text-5xl" />,
      title: 'Météo intégrée',
      description: 'Consulte les prévisions météo pour chaque étape de ton voyage et adapte ton itinéraire.',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: <FiActivity className="text-5xl" />,
      title: 'Suggestions d\'activités',
      description: 'Découvre les meilleures activités, restaurants et points d\'intérêt le long de ta route.',
      color: 'from-purple-500 to-purple-600',
    },
  ]

  return (
    <section id="fonctionnalites" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tout ce dont tu as besoin
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            RoadMate regroupe tous les outils essentiels pour un road trip réussi
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity`} />
              
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-6 shadow-lg`}>
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Extra Features List */}
        <div className="mt-16 bg-gradient-to-r from-primary-50 to-adventure-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Et bien plus encore...</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              '📱 Application mobile',
              '🗺️ Cartes hors ligne',
              '📸 Spots photo recommandés',
              '🏨 Réservation d\'hébergements',
              '⚡ Synchronisation en temps réel',
              '👥 Voyage en groupe',
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white rounded-xl p-4 shadow-sm"
              >
                <span className="text-2xl">{item.split(' ')[0]}</span>
                <span className="font-medium text-gray-700">{item.substring(3)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

