import React, { useState } from 'react';
import { 
  Instagram, 
  MapPin, 
  MessageCircle, 
  ChevronRight, 
  X, 
  Clock, 
  Info,
  ExternalLink,
  Share2,
  CalendarCheck
} from 'lucide-react';
import { SERVICES, CONTACT_INFO, PROFILE_IMAGE, ABOUT_TEXT, POLICIES } from './constants';
import { Service } from './types';

const App = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeTab, setActiveTab] = useState<'cilios' | 'sobrancelhas'>('cilios');

  const filteredServices = SERVICES.filter(s => s.category === activeTab);

  const handleWhatsAppClick = (message: string = "") => {
    const text = encodeURIComponent(message || `Olá, gostaria de agendar um horário.`);
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const ServiceModal = ({ service, onClose }: { service: Service; onClose: () => void }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white backdrop-blur hover:bg-white/20 transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image Header */}
        <div className="h-48 w-full relative">
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
          <div className="absolute bottom-4 left-4">
             <h3 className="text-2xl font-serif text-white font-bold">{service.title}</h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-zinc-300 leading-relaxed text-sm">
            {service.description}
          </p>

          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/50">
              <span className="font-medium text-white">Aplicação</span>
              <span className="font-bold text-brand-gold text-lg">R$ {service.price},00</span>
            </div>

            {service.maintenance && service.maintenance.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-1">Manutenções</p>
                {service.maintenance.map((m, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm text-zinc-400 px-2">
                    <span>Até {m.days} dias</span>
                    <span className="text-white">R$ {m.price},00</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => handleWhatsAppClick(`Olá, tenho interesse no ${service.title}. Gostaria de agendar.`)}
            className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
          >
            <CalendarCheck size={20} />
            Agendar Agora
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans pb-20 selection:bg-brand-gold selection:text-black">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-zinc-800 rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-700 rounded-full blur-[120px] opacity-10"></div>
      </div>

      <main className="relative z-10 max-w-lg mx-auto px-4 pt-12">
        
        {/* Profile Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-full p-[2px] bg-gradient-to-tr from-zinc-500 via-white to-zinc-500 shadow-xl">
              <img 
                src={PROFILE_IMAGE} 
                alt="Eluana Ceola" 
                className="w-full h-full rounded-full object-cover border-4 border-black"
              />
            </div>
          </div>
          
          <div className="space-y-1">
            <h1 className="font-serif text-3xl font-bold tracking-wide text-white">Studio Ceola</h1>
            <p className="text-zinc-400 text-sm uppercase tracking-widest text-[10px]">{CONTACT_INFO.subtitle}</p>
          </div>

          {/* Social / Quick Actions Row */}
          <div className="flex gap-4 mt-2">
            <a href={CONTACT_INFO.instagram} target="_blank" rel="noreferrer" className="p-3 bg-zinc-900 rounded-full text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800">
              <Instagram size={20} />
            </a>
            <button onClick={() => handleWhatsAppClick()} className="p-3 bg-zinc-900 rounded-full text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800">
              <MessageCircle size={20} />
            </button>
            <a href={CONTACT_INFO.mapsUrl} target="_blank" rel="noreferrer" className="p-3 bg-zinc-900 rounded-full text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800">
              <MapPin size={20} />
            </a>
             <button 
                onClick={() => {
                   if (navigator.share) {
                     navigator.share({
                       title: 'Studio Ceola Beauty',
                       text: 'Agende seu horário com a especialista Eluana Ceola.',
                       url: window.location.href,
                     }).catch(console.error);
                   }
                }}
                className="p-3 bg-zinc-900 rounded-full text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all border border-zinc-800">
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="space-y-3 mb-12">
          <button 
            onClick={() => handleWhatsAppClick()}
            className="w-full py-4 bg-white text-black font-bold rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center gap-3"
          >
            <MessageCircle size={20} className="fill-current" />
            Agendar Horário
          </button>
          
          <a 
            href={CONTACT_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full py-4 bg-zinc-900/80 border border-zinc-800 text-white font-medium rounded-xl hover:bg-zinc-800 transition-colors flex items-center justify-center gap-3 backdrop-blur-md"
          >
            <MapPin size={20} />
            Como Chegar
          </a>
        </div>

        {/* Services Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6 px-1">
             <h2 className="font-serif text-xl text-white">Procedimentos</h2>
             <div className="flex bg-zinc-900 rounded-lg p-1 border border-zinc-800">
               <button 
                onClick={() => setActiveTab('cilios')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${activeTab === 'cilios' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
               >
                 Cílios
               </button>
               <button 
                onClick={() => setActiveTab('sobrancelhas')}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${activeTab === 'sobrancelhas' ? 'bg-zinc-700 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
               >
                 Sobrancelhas
               </button>
             </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filteredServices.map((service) => (
              <div 
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 cursor-pointer shadow-lg"
              >
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h3 className="font-serif text-white text-sm font-semibold mb-1 leading-tight">{service.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-300">R$ {service.price}</span>
                    <div className="p-1 bg-white/10 rounded-full backdrop-blur">
                      <ChevronRight size={12} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="mb-12 bg-zinc-900/50 rounded-2xl p-6 border border-zinc-800 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-4 text-zinc-400">
            <Info size={16} />
            <span className="text-xs uppercase tracking-widest font-semibold">Quem sou eu</span>
          </div>
          <p className="text-zinc-300 text-sm leading-relaxed text-justify">
            {ABOUT_TEXT}
          </p>
        </section>

        {/* Policies Accordion */}
        <section className="mb-12">
          <h2 className="font-serif text-xl text-white mb-4 px-1">Informações Importantes</h2>
          <div className="space-y-3">
            {POLICIES.map((policy, idx) => (
              <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
                <h4 className="text-white font-medium text-sm mb-2 flex items-center gap-2">
                  <Clock size={14} className="text-zinc-500" />
                  {policy.title}
                </h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  {policy.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pb-8 pt-4 border-t border-zinc-900">
          <p className="font-serif text-lg text-white mb-2">Studio Ceola</p>
          <p className="text-zinc-600 text-xs max-w-[200px] mx-auto mb-6">
            {CONTACT_INFO.address}
          </p>
          <a 
            href="https://bio.site" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[10px] text-zinc-700 hover:text-zinc-500 transition-colors"
          >
            Design Profissional
            <ExternalLink size={8} />
          </a>
        </footer>

      </main>

      {/* Detail Modal */}
      {selectedService && (
        <ServiceModal 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />
      )}
    </div>
  );
};

export default App;