import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const VideoUpload: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);
  const [step, setStep] = useState<'upload' | 'detection' | 'processing' | 'complete'>('upload');

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleUpload();
  };

  const handleUpload = () => {
    setStep('detection');
    setTimeout(() => {
      setStep('processing');
      setTimeout(() => {
        setStep('complete');
      }, 3000);
    }, 1500);
  };

  return (
    <section
      id="comment"
      className="py-20 sm:py-24 lg:py-32 bg-white"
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
            Comment ça{' '}
            <span className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] bg-clip-text text-transparent">
              fonctionne
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Trois étapes simples pour supprimer le texte de vos vidéos
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={step === 'upload' ? handleUpload : undefined}
            className={`relative rounded-3xl p-8 sm:p-12 border-4 border-dashed transition-all cursor-pointer ${
              isDragging
                ? 'border-[#007BFF] bg-[#007BFF]/5 scale-105'
                : 'border-gray-300 hover:border-[#007BFF] hover:bg-gray-50'
            }`}
          >
            <AnimatePresence mode="wait">
              {step === 'upload' && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-2xl flex items-center justify-center"
                  >
                    <svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </motion.div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    Glissez-déposez votre vidéo
                  </h3>
                  <p className="text-gray-600 mb-6">
                    ou cliquez pour sélectionner un fichier
                  </p>
                  <p className="text-sm text-gray-500">
                    Formats supportés : MP4, MOV (jusqu'à 4K)
                  </p>
                </motion.div>
              )}

              {step === 'detection' && (
                <motion.div
                  key="detection"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                    className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#40E0D0] to-[#92FE9D] rounded-2xl flex items-center justify-center"
                  >
                    <svg
                      className="w-10 h-10 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </motion.div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    Détection du texte en cours...
                  </h3>
                  <p className="text-gray-600">
                    Analyse de chaque frame avec intelligence artificielle
                  </p>
                </motion.div>
              )}

              {step === 'processing' && (
                <motion.div
                  key="processing"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-6 relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="w-20 h-20 border-4 border-[#007BFF] border-t-transparent rounded-full"
                    ></motion.div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl">✨</span>
                    </div>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    Suppression du texte...
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Application de l'inpainting haute résolution
                  </p>
                  <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-md mx-auto">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3 }}
                      className="h-2.5 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-full"
                    ></motion.div>
                  </div>
                </motion.div>
              )}

              {step === 'complete' && (
                <motion.div
                  key="complete"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#40E0D0] to-[#92FE9D] rounded-2xl flex items-center justify-center"
                  >
                    <svg
                      className="w-10 h-10 text-white"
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
                  </motion.div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                    Vidéo prête !
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Le texte a été supprimé avec succès
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep('upload')}
                    className="px-8 py-3 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white rounded-full font-semibold shadow-lg"
                  >
                    Traiter une autre vidéo
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { number: '1', title: 'Import', desc: 'Téléchargez votre vidéo' },
              { number: '2', title: 'Détection', desc: 'IA détecte le texte' },
              { number: '3', title: 'Export', desc: 'Téléchargez le résultat' },
            ].map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {item.number}
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoUpload;
