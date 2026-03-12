import { motion } from 'motion/react';

export function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
              <img
                src="/foto-casal.jpeg"
                alt="Pr. Souza e Pra. Deize"
                className="w-full h-full object-cover object-[50%_25%]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]"></div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-gold-500/30 rounded-full blur-2xl"></div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <span className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Quem Somos
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-8 text-balance">
              Pr. Souza & Pra. Deize
            </h2>
            
            <div className="space-y-6 text-zinc-400 font-light leading-relaxed">
              <p>
                Somos um casal pastoral da Igreja Assembleia de Deus no Amazonas, atualmente servindo com alegria e dedicação no Distrito de Murituba.
              </p>
              <p>
                Ambos formados em Teologia pela Faculdade Boas Novas, dedicamos nossas vidas ao estudo da Palavra e ao cuidado com as ovelhas que o Senhor nos confiou. Nosso ministério é pautado no amor, na verdade bíblica e no acolhimento de cada vida que cruza nosso caminho.
              </p>
              <p>
                Nosso trabalho tem sido focado em mensagens profundas de edificação espiritual, na construção e estruturação de templos, e no fortalecimento da igreja local, buscando sempre o repovoamento da obra de Deus em nossa região.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-3xl font-serif text-white mb-2">23+</h4>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Anos de Pastorado</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif text-white mb-2">FBN</h4>
                <p className="text-sm text-zinc-500 uppercase tracking-wider">Formação Teológica</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
