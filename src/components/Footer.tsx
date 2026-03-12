import { Instagram, Facebook } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-serif font-medium tracking-wide text-zinc-100 mb-2">
              Pr. Souza <span className="text-gold-500">&</span> Pra. Deize
            </h3>
            <p className="text-zinc-500 text-sm">
              Igreja Assembleia de Deus no Amazonas<br/>
              Distrito de Murituba
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://www.instagram.com/pr.souzaedeize/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-gold-400 transition-colors" aria-label="Instagram">
              <Instagram size={24} />
            </a>
            <a href="https://www.facebook.com/friends/requests/?profile_id=100003632628421" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-gold-400 transition-colors" aria-label="Facebook">
              <Facebook size={24} />
            </a>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-sm">
            &copy; {currentYear} Pr. Souza e Pra. Deize. Todos os direitos reservados.
          </p>
          <div className="flex gap-4 text-sm text-zinc-600">
            <a href="#" className="hover:text-zinc-400 transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
