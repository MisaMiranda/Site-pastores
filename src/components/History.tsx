import { motion } from 'motion/react';

export function History() {
  const milestones = [
    {
      year: "1º Campo",
      title: "Canariá",
      description: "Onde iniciamos nossa jornada pastoral. Foi o nosso primeiro campo, um tempo de muito aprendizado, dependência de Deus e os primeiros passos no cuidado com as ovelhas."
    },
    {
      year: "2º Campo",
      title: "Vila Sião",
      description: "Um período de dedicação e crescimento. Vimos a mão de Deus operando maravilhas, fortalecendo a fé da congregação e consolidando nosso chamado."
    },
    {
      year: "3º Campo",
      title: "Abaetetuba",
      description: "Tempo de superar novos desafios e trabalhar arduamente na estruturação da igreja, sempre pautados no amor, no acolhimento e na verdade bíblica."
    },
    {
      year: "4º Campo",
      title: "Bonfim",
      description: "Uma fase de muita edificação espiritual e colheita de frutos. Focamos no fortalecimento da comunidade local e na expansão da mensagem do evangelho."
    },
    {
      year: "5º Campo (Atual)",
      title: "Murituba",
      description: "Atualmente, servimos com alegria no Distrito de Murituba. Nosso foco continua sendo o repovoamento da obra de Deus, a construção de templos e o cuidado com cada vida."
    }
  ];

  return (
    <section id="historia" className="py-24 md:py-32 bg-zinc-900/30 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block"
          >
            Nossa Trajetória
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-light"
          >
            História do Ministério
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2"></div>

          <div className="space-y-16">
            {milestones.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-2 w-14 h-14 rounded-full bg-zinc-950 border border-white/10 flex items-center justify-center md:-translate-x-1/2 z-10">
                  <div className="w-3 h-3 rounded-full bg-gold-500"></div>
                </div>

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right md:pr-16'}`}>
                  <span className="text-gold-400 font-serif italic text-xl mb-2 block">{item.year}</span>
                  <h3 className="text-2xl font-serif text-white mb-4">{item.title}</h3>
                  <p className="text-zinc-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
                
                {/* Empty space for the other side on desktop */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
