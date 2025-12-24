import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🎬',
      title: 'Import Multi-format',
      description:
        'Prend en charge MP4 et MOV, avec ajustement automatique pour vidéos verticales et horizontales.',
      color: 'from-[#007BFF] to-[#40E0D0]',
    },
    {
      icon: '🤖',
      title: 'Détection IA',
      description:
        'Modèle OCR et intelligence artificielle pour identifier et localiser le texte dans chaque frame.',
      color: 'from-[#7B1FA2] to-[#007BFF]',
    },
    {
      icon: '✨',
      title: 'Inpainting Haute Qualité',
      description:
        'Reconstruction des arrière-plans sans traces résiduelles avec post-traitement pour homogénéisation.',
      color: 'from-[#40E0D0] to-[#92FE9D]',
    },
    {
      icon: '🎯',
      title: 'Précision Maximale',
      description:
        'Algorithmes de suivi de texte précis sur toutes les frames pour éviter les erreurs de suppression.',
      color: 'from-[#007BFF] to-[#7B1FA2]',
    },
    {
      icon: '⚡',
      title: 'Traitement Rapide',
      description:
        'Optimisé pour des performances élevées, traitement rapide même pour des vidéos longues.',
      color: 'from-[#40E0D0] to-[#007BFF]',
    },
    {
      icon: '📱',
      title: 'Export Optimisé',
      description:
        'Exportation dans le format original ou adapté pour TikTok et autres plateformes sociales.',
      color: 'from-[#7B1FA2] to-[#40E0D0]',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white"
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
            Fonctionnalités{' '}
            <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
              Puissantes
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Une technologie de pointe pour transformer vos vidéos en quelques
            secondes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-4 shadow-lg`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
