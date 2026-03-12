import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export function Prayer() {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Construct WhatsApp message
    const phoneNumber = "5592995365561";
    const text = `Olá, a paz do Senhor! Meu nome é *${formData.name}* e gostaria de deixar o seguinte pedido de oração:\n\n"${formData.message}"`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;

    // Simulate a brief loading state before redirecting
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      window.open(whatsappUrl, '_blank');
      setFormData({ name: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 800);
  };

  return (
    <section id="oracao" className="py-24 md:py-32 relative">
      <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block"
        >
          Intercessão
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-serif font-light mb-6"
        >
          Pedido de Oração
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 font-light leading-relaxed mb-12"
        >
          Acreditamos no poder da oração. Compartilhe conosco suas necessidades espirituais e estaremos intercedendo por sua vida e sua família.
        </motion.p>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-6 text-left"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Seu Nome</label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/50 transition-all"
              placeholder="Como podemos te chamar?"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Seu Pedido</label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500/50 focus:ring-1 focus:ring-gold-500/50 transition-all resize-none"
              placeholder="Escreva aqui seu pedido de oração..."
            ></textarea>
          </div>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-medium hover:bg-zinc-200 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="animate-pulse">Enviando...</span>
            ) : submitted ? (
              <span className="text-emerald-600 flex items-center gap-2">Enviado com sucesso!</span>
            ) : (
              <>
                Enviar Pedido <Send size={18} />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
