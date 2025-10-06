export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sophie Martin',
      role: 'Nomade digitale',
      avatar: '👩‍💼',
      content: 'RoadMate a transformé ma façon de voyager ! Plus besoin de passer des heures à planifier, tout est généré automatiquement et c\'est parfait.',
      rating: 5,
    },
    {
      name: 'Lucas Dupont',
      role: 'Photographe voyageur',
      avatar: '📸',
      content: 'J\'adore les suggestions de spots photo ! RoadMate m\'a fait découvrir des endroits incroyables que je n\'aurais jamais trouvés seul.',
      rating: 5,
    },
    {
      name: 'Emma & Jules',
      role: 'Couple aventurier',
      avatar: '❤️',
      content: 'Nous avons fait 5 road trips avec RoadMate cette année. L\'estimation du budget nous aide énormément à planifier nos voyages.',
      rating: 5,
    },
  ]

  return (
    <section id="temoignages" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ils adorent RoadMate
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Rejoins des milliers de voyageurs satisfaits
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-shadow"
            >
              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">⭐</span>
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-adventure-400 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '2,500+', label: 'Voyageurs' },
            { value: '5,000+', label: 'Itinéraires créés' },
            { value: '4.9/5', label: 'Note moyenne' },
            { value: '50+', label: 'Pays couverts' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-adventure-500 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

