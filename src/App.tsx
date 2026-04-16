/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Bone, 
  MapPin, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Star, 
  Scissors, 
  Heart, 
  ShieldCheck, 
  Award, 
  ChevronRight,
  Menu,
  X,
  Instagram,
  Facebook,
  Search
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

// Common animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transiton: { staggerChildren: 0.1 } }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/5562996676616";

  return (
    <div className="min-h-screen font-sans bg-bg-page text-secondary selection:bg-primary selection:text-white">
      {/* --- Sticky Header --- */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-primary rounded-lg text-white">
              <Bone size={20} />
            </div>
            <span className="text-xl font-extrabold tracking-tight">Unipet<span className="text-primary">Canedo</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-bold uppercase tracking-wider text-muted">
            <a href="#inicio" className="hover:text-primary transition-colors">Início</a>
            <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
            <a href="#sobre" className="hover:text-primary transition-colors">Sobre Nós</a>
            <a href="#depoimentos" className="hover:text-primary transition-colors">Depoimentos</a>
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-5 py-2.5 rounded-xl hover:bg-primary-hover transition-all shadow-md shadow-primary/10">
              Agendar
            </a>
          </nav>

          {/* ... mobile toggle ... */}
          <button className="md:hidden p-2 text-secondary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, scaleY: 0.95 }}
              animate={{ opacity: 1, scaleY: 1 }}
              exit={{ opacity: 0, scaleY: 0.95 }}
              className="md:hidden bg-white border-b border-gray-100 origin-top"
            >
              <div className="flex flex-col p-6 gap-5 font-bold text-sm uppercase tracking-wider text-muted">
                <a href="#inicio" onClick={() => setIsMenuOpen(false)}>Início</a>
                <a href="#servicos" onClick={() => setIsMenuOpen(false)}>Serviços</a>
                <a href="#sobre" onClick={() => setIsMenuOpen(false)}>Sobre Nós</a>
                <a href="#depoimentos" onClick={() => setIsMenuOpen(false)}>Depoimentos</a>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-primary text-white text-center py-4 rounded-xl mt-2 shadow-lg shadow-primary/20">
                  Agendar via WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* --- Hero Section --- */}
        <section id="inicio" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-10">
              <motion.div 
                className="lg:w-1/2"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl md:text-7xl font-extrabold leading-[1.05] mb-6 tracking-tight text-secondary">
                  O cuidado que seu <br />
                  <span className="text-primary italic">melhor amigo</span> merece.
                </h1>
                <p className="text-lg md:text-xl text-muted mb-6 max-w-lg leading-relaxed">
                  Referência em Senador Canedo-GO. Atendimento humanizado, equipe especializada e o melhor banho e tosa da região.
                </p>

                <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100 mb-10">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-primary text-white px-2 py-0.5 rounded">Google</span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <span className="text-[11px] font-bold text-muted">
                    5.0 (52 avaliações)
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-2xl text-lg font-extrabold hover:bg-primary-hover transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3">
                    Agendar pelo WhatsApp <ChevronRight size={22} />
                  </a>
                  <div className="flex items-center gap-3 px-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                          <img src={`https://picsum.photos/seed/cute-dog-${i}/100/100`} alt="Pet" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                    <span className="text-sm font-bold text-secondary/60 tracking-tight">+1.000 Pets Felizes</span>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="lg:w-1/2 relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative z-10 rounded-[32px] overflow-hidden shadow-theme border-8 border-white">
                  <img src="/images/dog-hero.jpg" alt="Cachorro feliz no petshop" className="w-full h-auto" referrerPolicy="no-referrer" />
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-theme z-20 border border-primary/5"
                >
                  <p className="text-[10px] text-muted font-black uppercase tracking-[0.2em] mb-1">Vagas Hoje</p>
                  <p className="text-xl font-black text-primary">Disponíveis</p>
                </motion.div>
                
                <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* --- Services Section --- */}
        <section id="servicos" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-20">
              <span className="text-primary font-black uppercase tracking-[0.3em] text-[11px] mb-4 block">Especialidades</span>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-secondary">Nossos <span className="text-primary">Serviços.</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  icon: "🛁", 
                  title: "Banho & Tosa", 
                  desc: "Estética animal com produtos premium e secagem cuidadosa." 
                },
                { 
                  icon: "🩺", 
                  title: "Consultório", 
                  desc: "Atendimento veterinário focado no bem-estar e saúde preventiva." 
                },
                { 
                  icon: "🍖", 
                  title: "Pet Shop", 
                  desc: "As melhores rações, brinquedos e acessórios para seu pet." 
                },
                { 
                  icon: "🏠", 
                  title: "Hotelaria", 
                  desc: "Ambiente seguro e divertido para seu pet enquanto você viaja." 
                }
              ].map((service, idx) => (
                <motion.div 
                  key={idx}
                  {...fadeInUp}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-white rounded-[24px] p-8 shadow-theme border border-primary/5 hover:border-primary/20 transition-all text-center"
                >
                  <div className="w-16 h-16 bg-bg-page rounded-2xl flex items-center justify-center text-3xl mx-auto mb-6 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-extrabold mb-3 text-secondary">{service.title}</h3>
                  <p className="text-sm text-muted leading-relaxed font-medium">{service.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- About Section --- */}
        <section id="sobre" className="py-24 bg-bg-page scroll-mt-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Excelência no <span className="text-primary">atendimento pet.</span></h2>
              <div className="space-y-6 text-muted font-medium text-lg leading-relaxed">
                <p>A Unipet Canedo nasceu da paixão pelos animais e do desejo de oferecer um serviço de alta qualidade em Senador Canedo.</p>
                <p>Utilizamos apenas os melhores produtos e equipamentos, aliados a uma equipe que ama o que faz.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
              {["Tecnologia", "Conforto", "Qualidade", "Localização"].map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-4 text-center transition-all hover:shadow-md hover:border-primary/20"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <CheckCircle2 size={24} />
                  </div>
                  <span className="font-bold text-secondary">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="rounded-[40px] overflow-hidden shadow-theme border-8 border-white bg-white">
                <img src="/images/petshop-excellence.jpg" alt="Excelência no atendimento Unipet Canedo" className="w-full h-auto max-h-[500px] object-contain" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-sm font-medium text-secondary/60">
          <div>
            <span className="text-secondary font-bold">Unipet Canedo</span> — Senador Canedo, GO
          </div>
          <div className="flex gap-8">
            <span className="flex items-center gap-2"><Clock size={16} className="text-primary" /> Seg-Sáb: 08:00 - 18:00</span>
          </div>
          <div className="text-secondary/40">
            © 2026 Reservados
          </div>
        </div>
      </footer>

      {/* --- Floating WhatsApp --- */}
      <a 
        href={whatsappLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.3)] z-[999] animate-pulse-whatsapp"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}
