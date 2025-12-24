import React from 'react';
import { motion } from 'framer-motion';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Starter',
      price: 'Gratuit',
      period: '',
      features: [
        '1 vidéo par jour',
        'Résolution jusqu\'à 1080p',
        'Traitement standard',
        'Support communautaire',
      ],
      popular: false,
      gradient: 'from-gray-400 to-gray-600',
    },
    {
      name: 'Pro',
      price: '19',
      period: '€/mois',
      features: [
        'Vidéos illimitées',
        'Résolution jusqu\'à 4K',
        'Traitement prioritaire',
        'Support par email',
        'Export multi-format',
      ],
      popular: true,
      gradient: 'from-[#007BFF] to-[#7B1FA2]',
    },
    {
      name: 'Enterprise',
      price: 'Sur mesure',
      period: '',
      features: [
        'Tout du plan Pro',
        'API personnalisée',
        'Support dédié 24/7',
        'Formation équipe',
        'SLA garanti',
      ],
      popular: false,
      gradient: 'from-[#40E0D0] to-[#92FE9D]',
    },
  ];

  return (
    <section
      id="tarifs"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-white via-gray-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tarifs{' '}
            <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
              Transparents
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all border-2 ${
                plan.popular
                  ? 'border-[#007BFF] scale-105 md:scale-110'
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Populaire
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center mb-4">
                  <span
                    className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <svg
                      className="w-5 h-5 text-[#40E0D0] mr-3 mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 px-6 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {plan.price === 'Gratuit' ? 'Commencer' : plan.price === 'Sur mesure' ? 'Nous contacter' : 'Essayer maintenant'}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
