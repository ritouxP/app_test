import { FiMapPin, FiZap, FiMap } from 'react-icons/fi'

export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      icon: <FiMapPin className="text-4xl" />,
      title: 'Choisis ta destination et la durée',
      description: 'Sélectionne où tu veux aller et combien de temps tu disposes. RoadMate s\'occupe du reste.',
    },
    {
      number: '2',
      icon: <FiZap className="text-4xl" />,
      title: 'RoadMate génère ton itinéraire idéal',
      description: 'Notre IA analyse tes préférences et crée un parcours optimisé avec les meilleurs points d\'intérêt.',
    },
    {
      number: '3',
      icon: <FiMap className="text-4xl" />,
      title: 'Visualise ton trajet sur une carte interactive',
      description: 'Explore ton itinéraire sur une carte détaillée avec tous les arrêts, hébergements et activités.',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comment ça marche ?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Créer ton road trip parfait n'a jamais été aussi simple
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (desktop only) */}
          <div className="hidden md:block absolute top-24 left-1/6 right-1/6 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-adventure-400 z-0" 
               style={{ top: '6rem', left: '16.666%', right: '16.666%' }} 
          />

          {steps.map((step, index) => (
            <div key={index} className="relative z-10">
              {/* Step Number Circle */}
              <div className="flex justify-center mb-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-adventure-500 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-3xl font-bold">{step.number}</span>
                </div>
              </div>

              {/* Icon */}
              <div className="flex justify-center mb-4 text-primary-500">
                {step.icon}
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

