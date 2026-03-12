import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/foto-igreja.jpeg"
          alt="Igreja e Ministério"
          className="w-full h-full object-cover object-[50%_25%] opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/80 to-zinc-950"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6"
        >
          <span className="text-gold-500 text-sm md:text-base font-medium tracking-[0.2em] uppercase">
            Ministério Pastoral
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-light tracking-tight text-white mb-8 text-balance"
        >
          Fé, Esperança e <br className="hidden md:block" />
          <span className="italic text-zinc-300">Transformação</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-12 text-balance font-light leading-relaxed"
        >
          Mais de 23 anos dedicados exclusivamente ao pastorado, levando a Palavra ao coração dos nossos irmãos no Norte do Brasil
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <a
            href="#historia"
            className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-zinc-200 transition-colors"
          >
            Conheça nossa história
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contato"
            className="flex items-center gap-3 px-8 py-4 rounded-full font-medium border border-white/20 hover:bg-white/5 transition-colors"
          >
            Acompanhe o ministério
          </a>
        </motion.div>
      </div>
    </section>
  );
}
