import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export function Contact() {
  const whatsappNumber = "5592995365561"; // WhatsApp number
  const whatsappMessage = encodeURIComponent("Olá, a paz do Senhor, meus pastores!\nTudo bem?");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="contato" className="py-24 md:py-32 relative bg-zinc-900/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Contato
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-8">
              Fale Conosco
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-12 max-w-md">
              Estamos de braços abertos para receber você. Entre em contato para saber mais sobre nossos cultos, eventos ou para uma palavra pastoral.
            </p>

            <div className="space-y-8">
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-6 glass-panel rounded-2xl hover:bg-zinc-800/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-serif text-white mb-1">WhatsApp</h4>
                  <p className="text-zinc-400 text-sm">Clique para enviar uma mensagem direta para o nosso WhatsApp: (92) 99536-5561.</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-6 glass-panel rounded-2xl">
                <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center shrink-0">
                  <MapPin size={24} className="text-gold-500" />
                </div>
                <div>
                  <h4 className="text-xl font-serif text-white mb-1">Localização</h4>
                  <p className="text-zinc-400 text-sm">
                    Igreja Assembleia de Deus no Amazonas<br/>
                    Distrito de Murituba, Amazonas, Brasil
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="h-[400px] lg:h-auto min-h-[400px] rounded-3xl overflow-hidden border border-white/10 relative"
          >
            <iframe
              src="https://maps.google.com/maps?q=-3.8640245,-62.4841374&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa do Distrito de Murituba"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
