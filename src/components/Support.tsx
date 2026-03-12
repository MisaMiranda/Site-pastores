import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, CheckCircle2 } from 'lucide-react';

export function Support() {
  const [copied, setCopied] = useState(false);
  const pixKey = "26326833272"; // Chave PIX (CPF)

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="apoie" className="py-24 md:py-32 relative bg-zinc-900/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block">
              Missões
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-8 text-balance">
              Apoie a Obra de Deus
            </h2>
            <p className="text-zinc-400 font-light leading-relaxed mb-6">
              O trabalho missionário no Distrito de Murituba enfrenta desafios diários. Nossa missão é levar a palavra, construir templos e oferecer suporte espiritual e social às famílias da região.
            </p>
            <p className="text-zinc-400 font-light leading-relaxed mb-10">
              Se você deseja contribuir com a obra de Deus realizada em nossa comunidade, sua ajuda será uma bênção para continuar levando esperança e fé.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="glass-panel p-8 md:p-12 rounded-3xl w-full max-w-md relative overflow-hidden group">
              {/* Decorative Glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold-500/20 rounded-full blur-3xl group-hover:bg-gold-500/30 transition-colors duration-500"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-serif text-white mb-2">Ofertas e Dízimos</h3>
                <p className="text-sm text-zinc-500 mb-8">Contribua via PIX de forma rápida e segura.</p>
                
                <div className="bg-black/50 border border-white/10 rounded-xl p-4 mb-6 flex items-center justify-between">
                  <div className="overflow-hidden">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block mb-1">Chave PIX (CPF)</span>
                    <span className="text-white font-mono text-sm sm:text-base truncate block">{pixKey}</span>
                  </div>
                  <button 
                    onClick={handleCopy}
                    className="ml-4 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-gold-400"
                    aria-label="Copiar chave PIX"
                  >
                    {copied ? <CheckCircle2 size={20} className="text-emerald-400" /> : <Copy size={20} />}
                  </button>
                </div>
                
                <div className="text-center">
                  <p className="text-xs text-zinc-500 italic">
                    "Cada um contribua segundo propôs no seu coração; não com tristeza, ou por necessidade; porque Deus ama ao que dá com alegria." <br/>
                    <span className="text-gold-500/70 not-italic mt-1 block">— 2 Coríntios 9:7</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
