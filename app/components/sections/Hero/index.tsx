'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Download, Link, Sparkles } from 'lucide-react';

import { AnimatedBackground } from './AnimatedBackground';
import { CursorLight } from './CursorLight';
import { Button } from '@/app/components/ui/button';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  const competences = [
    'Intelligence Artificielle',
    'Développement Full Stack',
    'Cybersécurité',
    'Cloud & DevOps',
  ];

  const statistiques = [
    { valeur: '15+', label: 'Projets' },
    { valeur: '10+', label: 'Technologies' },
    { valeur: '3+', label: 'Projets IA' },
  ];

  return (
    <section className="
      relative
      min-h-screen
      flex
      items-center
      overflow-hidden
      px-4
      sm:px-6
      pt-16
      sm:pt-20
      lg:pt-0
    ">
      <AnimatedBackground />
      <CursorLight />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="
          max-w-7xl
          mx-auto
          w-full
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-8
          md:gap-12
          lg:gap-16
          items-center
        "
      >
        {/* CONTENU GAUCHE */}
        <div className="
          space-y-6
          sm:space-y-8
          text-center
          lg:text-left
          order-2
          lg:order-1
        ">
          {/* Badge */}
          {/* <motion.div
            variants={itemVariants}
            className="
              inline-flex
              items-center
              gap-2
              px-3
              sm:px-4
              py-1.5
              sm:py-2
              rounded-full
              border
              border-blue-500/30
              bg-blue-500/10
              text-blue-400
              text-xs
              sm:text-sm
              mx-auto
              lg:mx-0
            "
          >
            <Sparkles size={14} className="sm:w-4 sm:h-4" />
            Disponible pour des opportunités
          </motion.div> */}

          {/* Nom */}
          <motion.div variants={itemVariants}>
            <p className="
              text-sm
              sm:text-base
              md:text-xl
              text-gray-400
              tracking-[0.3em]
              sm:tracking-[0.4em]
            ">
              FEUDJIO
            </p>

            <h1 className="
              mt-2
              sm:mt-3
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-bold
              bg-gradient-to-r
              from-white
              via-blue-300
              to-purple-400
              text-transparent
              bg-clip-text
              leading-tight
            ">
              Aurluce
              <br className="hidden sm:block" />
              Feudjio
            </h1>
          </motion.div>

          {/* Rôle */}
          <motion.div variants={itemVariants}>
            <h2 className="
              text-xl
              sm:text-2xl
              md:text-3xl
              font-semibold
              text-gray-200
            ">
              Ingénieur Logiciel 
              <span className="text-blue-500"> Full-Stack </span>
            </h2>

            <p className="
              mt-3
              sm:mt-4
              text-sm
              sm:text-base
              text-gray-400
              max-w-xl
              leading-relaxed
              mx-auto
              lg:mx-0
            ">
              Je conçois et développe des solutions technologiques innovantes qui transforment
              des idées complexes en produits performants. Spécialisé en intelligence artificielle,
              cybersécurité et architectures cloud modernes.
            </p>
          </motion.div>

          {/* Compétences */}
          <motion.div
            variants={itemVariants}
            className="
              flex
              flex-wrap
              gap-2
              sm:gap-3
              justify-center
              lg:justify-start
            "
          >
            {competences.map((competence, index) => (
              <motion.span
                key={competence}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="
                  px-3
                  sm:px-4
                  py-1.5
                  sm:py-2
                  rounded-full
                  text-[10px]
                  sm:text-sm
                  border
                  border-gray-700
                  bg-white/5
                  backdrop-blur
                  text-gray-300
                  hover:border-blue-500
                  hover:bg-blue-500/10
                  hover:text-white
                  transition-all
                  duration-300
                  cursor-default
                "
              >
                {competence}
              </motion.span>
            ))}
          </motion.div>

        {/* Boutons */}
          <motion.div
            variants={itemVariants}
            className="
              flex
              flex-wrap
              gap-3
              sm:gap-4
              justify-center
              lg:justify-start
            "
          >
            {/* Bouton Voir les projets - avec Link */}
            <Link href="/projects">
              <Button
                variant="glow"
                className="
                  flex
                  items-center
                  gap-2
                  px-5
                  sm:px-6
                  py-2.5
                  sm:py-3
                  text-sm
                  sm:text-base
                  cursor-pointer
                "
              >
                Voir les projets
                <ArrowRight size={16} className="sm:w-[18px] sm:h-[18px]" />
              </Button>
            </Link>

            <Dialog.Root>
              <Dialog.Trigger asChild>
                <Button
                  variant="dark"
                  className="
                    flex
                    items-center
                    gap-2
                    px-5
                    sm:px-6
                    py-2.5
                    sm:py-3
                    text-sm
                    sm:text-base
                    cursor-pointer
                  "
                >
                  télécharger le CV
                  <Download size={16} className="sm:w-[18px] sm:h-[18px]" />
                </Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-[51] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-slate-950 p-6 text-white shadow-2xl">
                  <Dialog.Title className="text-xl font-semibold">
                    Choisir la version du CV
                  </Dialog.Title>
                  <Dialog.Description className="mt-2 text-sm text-slate-400">
                    Sélectionnez la langue du document à télécharger.
                  </Dialog.Description>
                  <div className="mt-6 grid gap-3">
                    <Dialog.Close asChild>
                      <a
                        href="/Aurluce_Feudjio_CV_ATS_FR.pdf"
                        download
                        className="rounded-xl border border-white/10 px-4 py-3 text-sm font-medium transition hover:border-primary hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        CV en français
                      </a>
                    </Dialog.Close>
                    <Dialog.Close asChild>
                      <a
                        href="/Aurluce_Feudjio_CV_ATS.pdf"
                        download
                        className="rounded-xl border border-white/10 px-4 py-3 text-sm font-medium transition hover:border-primary hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        CV en anglais
                      </a>
                    </Dialog.Close>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="mt-5 w-full rounded-xl px-4 py-2 text-sm text-slate-400 transition hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      Annuler
                    </button>
                  </Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </motion.div>

          {/* Statistiques */}
          <motion.div
            variants={itemVariants}
            className="
              flex
              gap-8
              sm:gap-10
              justify-center
              lg:justify-start
              pt-4
              sm:pt-5
            "
          >
            {statistiques.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + index * 0.1 }}
                className="text-center lg:text-left"
              >
                <p className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  text-white
                ">
                  {stat.valeur}
                </p>
                <span className="
                  text-gray-500
                  text-[10px]
                  sm:text-sm
                ">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* IMAGE */}
        <motion.div
          variants={itemVariants}
          className="
            order-1
            lg:order-2
            flex
            justify-center
            mt-6
            sm:mt-0
          "
        >
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
            {/* Lueur */}
            <div className="
              absolute
              inset-0
              rounded-full
              bg-blue-500/20
              blur-3xl
              animate-pulse
            "/>

            {/* Carte flottante - Haut */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
                absolute
                -top-4
                -left-6
                sm:-top-6
                sm:-left-10
                bg-black/70
                backdrop-blur-sm
                border
                border-gray-700
                px-3
                sm:px-4
                py-1.5
                sm:py-2
                rounded-xl
                text-[10px]
                sm:text-sm
                text-gray-200
                whitespace-nowrap
                shadow-lg
                z-10
              "
            >
              🤖 Ingénieur IA
            </motion.div>

            {/* Carte flottante - Bas */}
            {/* <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="
                absolute
                bottom-6
                -right-6
                sm:bottom-10
                sm:-right-10
                bg-black/70
                backdrop-blur-sm
                border
                border-gray-700
                px-3
                sm:px-4
                py-1.5
                sm:py-2
                rounded-xl
                text-[10px]
                sm:text-sm
                text-gray-200
                whitespace-nowrap
                shadow-lg
                z-10
              "
            >
              🔐 Cybersécurité
            </motion.div> */}

            {/* Carte disponibilité */}
            <motion.div
              className="
                absolute
                -bottom-2
                -right-2
                sm:-bottom-3
                sm:-right-3
                md:-bottom-4
                md:-right-4
                bg-gray-900/90
                backdrop-blur-sm
                border
                border-gray-700
                rounded-lg
                sm:rounded-xl
                px-2
                py-1.5
                sm:px-3
                sm:py-2
                md:px-4
                md:py-2.5
                z-10
              "
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] sm:text-xs text-gray-300">Disponible</span>
              </div>
            </motion.div>

           <div className="
  relative
  w-48 h-48
  sm:w-56 sm:h-56
  md:w-72 md:h-72
  lg:w-80 lg:h-80
  xl:w-96 xl:h-96
  rounded-full
  overflow-hidden
  border-2
  border-blue-500/40
  shadow-2xl
  shadow-blue-500/20
  mx-auto
">
  <Image
    src="/images/profil.jpg"
    fill
    priority
    sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
    alt="Archile Feudjio - Ingénieur Logiciel"
    className="
      object-cover
      transition-transform
      duration-700
      hover:scale-110
    "
    style={{
      objectPosition: '50% 5%', // Centre horizontal, 25% depuis le haut
    }}
  />
  {/* Superposition pour effet de profondeur */}
  <div className="
    absolute
    inset-0
    bg-gradient-to-tr
    from-blue-500/10
    via-transparent
    to-transparent
    pointer-events-none
    rounded-full
  "/>
</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Indicateur de défilement - caché sur mobile */}
      <motion.div
        className="
          absolute
          bottom-4
          sm:bottom-6
          md:bottom-8
          left-1/2
          -translate-x-1/2
          hidden
          sm:block
        "
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="
          w-5
          h-8
          sm:w-6
          sm:h-10
          border-2
          border-gray-700
          rounded-full
          flex
          justify-center
        ">
          <div className="
            w-1
            h-2
            sm:h-3
            bg-blue-500
            rounded-full
            mt-2
            animate-bounce
          "/>
        </div>
      </motion.div>
    </section>
  );
};