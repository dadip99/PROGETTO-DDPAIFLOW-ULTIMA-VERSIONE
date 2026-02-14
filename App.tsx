
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Zap, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  Download, 
  Trash2,
  Cpu,
  Smartphone,
  MessageSquare,
  ArrowRight,
  Code2,
  Rocket
} from 'lucide-react';
import { Lead, FormState } from './types';

const STORAGE_KEY = 'ddpaiflow_leads_v1';

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [formData, setFormData] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // Load leads on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setLeads(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse leads", e);
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleString('it-IT'),
      ...formData
    };

    const updatedLeads = [...leads, newLead];
    setLeads(updatedLeads);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLeads));
    
    setIsSubmitted(true);
    setFormData({ name: '', phone: '', email: '', message: '' });
    
    // Auto-scroll to success message or stay there
    setTimeout(() => setIsSubmitted(false), 8000);
  };

  const downloadCSV = () => {
    if (leads.length === 0) return;
    
    // Format for easy import into Google AI Studio (CSV)
    const headers = ['Nome', 'Telefono', 'Email', 'Messaggio/Settore', 'Data'];
    const csvRows = leads.map(l => [
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.phone}"`,
      `"${(l.email || '').replace(/"/g, '""')}"`,
      `"${(l.message || '').replace(/"/g, '""')}"`,
      `"${l.timestamp}"`
    ].join(','));

    const csvContent = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ddpaiflow_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearLeads = () => {
    if (window.confirm('Sei sicuro di voler eliminare definitivamente tutti i contatti?')) {
      setLeads([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 grid-pattern opacity-[0.03] pointer-events-none"></div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-xl shadow-lg shadow-blue-200">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">
              DDPai<span className="text-blue-600">Flow</span>
            </span>
          </div>
          <button 
            onClick={scrollToForm}
            className="hidden sm:flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-md active:scale-95"
          >
            Consulenza Gratuita
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-20 md:pt-24 md:pb-32">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-bold mb-8 border border-blue-100 shadow-sm">
            <Rocket size={16} />
            Efficienza tramite l'Intelligenza Artificiale
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
            Automatizza il tuo business con <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">DDPaiFlow</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Siamo due <span className="text-slate-900 font-semibold underline decoration-blue-500 decoration-2 underline-offset-4">ingegneri informatici</span> specializzati in automazioni su misura. 
            Risparmia tempo, riduci gli errori e scala la tua attività oggi stesso.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToForm}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-2xl font-black text-xl shadow-2xl shadow-blue-200 transition-all flex items-center justify-center gap-3 group active:scale-95"
            >
              Richiedi una consulenza gratuita
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 opacity-60">
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={18} className="text-blue-600" /> Ricontatto in 24h
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 size={18} className="text-blue-600" /> Analisi Personalizzata
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Perché scegliere DDPaiFlow?</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="group p-10 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 duration-300">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform">
                <Code2 size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Esperti Senior</h3>
              <p className="text-slate-600 text-lg leading-relaxed">Niente dilettanti. Parlerai direttamente con chi progetta e scrive il codice della tua automazione.</p>
            </div>
            <div className="group p-10 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 duration-300">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                <Zap size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Time-to-Value Rapido</h3>
              <p className="text-slate-600 text-lg leading-relaxed">Le nostre soluzioni sono progettate per essere implementate velocemente e mostrare risultati in pochi giorni.</p>
            </div>
            <div className="group p-10 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 duration-300">
              <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg shadow-emerald-100 group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Etica e Privacy</h3>
              <p className="text-slate-600 text-lg leading-relaxed">Trattiamo i tuoi dati e quelli dei tuoi clienti con i più alti standard di sicurezza informatica.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section id="contact-form" className="py-24 px-4 bg-slate-50">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
              <Smartphone size={150} />
            </div>
            
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-center text-white">
              <h2 className="text-4xl font-black mb-3 italic">Facciamo il salto</h2>
              <p className="text-blue-100 text-lg font-medium">Lascia i tuoi recapiti, ti richiamiamo noi.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="p-10 space-y-6">
              {isSubmitted ? (
                <div className="py-12 text-center animate-in fade-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900 mb-3">Ricevuto!</h3>
                  <p className="text-slate-600 text-xl font-medium">Controlla il telefono, ti chiameremo entro 24 ore.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-800 uppercase tracking-wider ml-1">Nome completo</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Es: Marco Bianchi"
                        className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-600 focus:ring-0 outline-none transition-all placeholder:text-slate-400 text-lg font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-800 uppercase tracking-wider ml-1">Cellulare (WhatsApp)</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Es: 333 123 4567"
                        className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-600 focus:ring-0 outline-none transition-all placeholder:text-slate-400 text-lg font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-800 uppercase tracking-wider ml-1">Email (Opzionale)</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="nome@azienda.it"
                        className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-600 focus:ring-0 outline-none transition-all placeholder:text-slate-400 text-lg font-medium"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-800 uppercase tracking-wider ml-1">Settore o Richiesta</label>
                      <textarea 
                        rows={3}
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Di cosa hai bisogno? (Es: chatbot, email automatiche, gestione lead)"
                        className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-600 focus:ring-0 outline-none transition-all placeholder:text-slate-400 text-lg font-medium resize-none"
                      ></textarea>
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl text-xl shadow-xl shadow-blue-200 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3"
                  >
                    Richiamami subito
                    <ChevronRight size={24} />
                  </button>
                  <div className="flex items-center justify-center gap-2 text-slate-400 pt-2">
                    <ShieldCheck size={16} />
                    <span className="text-xs font-bold uppercase tracking-widest italic">100% Privacy Garantita</span>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Team/About Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/20 to-transparent pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block px-4 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-blue-500/20">
                  Chi siamo
                </div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-8">Passione Ingegneristica, Soluzioni Reali.</h2>
                <p className="text-slate-400 text-xl leading-relaxed mb-8">
                  Non vendiamo fuffa o corsi. Siamo due ingegneri che mettono le mani sul codice per risolvere i colli di bottiglia del tuo lavoro quotidiano.
                </p>
                <p className="text-slate-300 text-lg font-medium flex items-center justify-center md:justify-start gap-4">
                  <span className="w-12 h-[2px] bg-blue-600"></span>
                  Founder & Engineers @ DDPaiFlow
                </p>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 float-animation">
                  <div className="absolute inset-0 bg-blue-600 rounded-[2rem] rotate-6 opacity-20"></div>
                  <div className="absolute inset-0 bg-white/5 rounded-[2rem] border border-white/10 backdrop-blur-sm flex items-center justify-center p-10 text-white">
                    <div className="text-center">
                      <Cpu size={80} className="mx-auto mb-6 text-blue-500" />
                      <div className="text-3xl font-black italic tracking-tighter">DDPaiFlow</div>
                      <div className="text-blue-400 font-bold uppercase tracking-widest text-[10px] mt-2">Next Gen Automation</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1 rounded-lg">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-slate-900">
                DDPaiFlow
              </span>
            </div>
            <p className="text-slate-400 text-sm font-medium">Automatizziamo il tuo futuro, un processo alla volta.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 text-sm font-bold text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600 transition-colors uppercase tracking-widest">Termini & Condizioni</a>
            <button 
              onClick={() => setShowAdmin(!showAdmin)}
              className="text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-widest border-b-2 border-blue-600/20"
            >
              Gestione Lead (Admin)
            </button>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-50 text-center text-slate-400 text-xs font-medium">
          &copy; {new Date().getFullYear()} DDPaiFlow. Tutti i diritti riservati. Sviluppato con passione da Ingegneri.
        </div>

        {/* Admin Section (CSV Export) */}
        {showAdmin && (
          <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-4xl max-h-[90vh] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col">
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Pannello Lead</h3>
                  <p className="text-slate-500 font-medium">Hai raccolto <span className="text-blue-600">{leads.length}</span> contatti</p>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={downloadCSV}
                    disabled={leads.length === 0}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg shadow-blue-100"
                  >
                    <Download size={20} /> Scarica CSV (per AI Studio)
                  </button>
                  <button 
                    onClick={() => setShowAdmin(false)}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-6 py-3 rounded-2xl font-bold transition-all"
                  >
                    Chiudi
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-auto p-8">
                {leads.length > 0 ? (
                  <table className="w-full text-left border-separate border-spacing-y-3">
                    <thead>
                      <tr className="text-slate-400 text-xs font-black uppercase tracking-widest">
                        <th className="px-4">Data</th>
                        <th className="px-4">Nome</th>
                        <th className="px-4">Telefono</th>
                        <th className="px-4">Email</th>
                        <th className="px-4">Azione</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leads.slice().reverse().map(l => (
                        <tr key={l.id} className="bg-slate-50 hover:bg-slate-100 transition-colors">
                          <td className="px-4 py-4 rounded-l-2xl text-slate-500 text-xs">{l.timestamp}</td>
                          <td className="px-4 py-4 font-bold text-slate-900">{l.name}</td>
                          <td className="px-4 py-4 font-mono text-blue-600">{l.phone}</td>
                          <td className="px-4 py-4 text-slate-600 italic text-sm truncate max-w-[150px]">{l.email || '-'}</td>
                          <td className="px-4 py-4 rounded-r-2xl">
                             <button 
                              onClick={() => {
                                const up = leads.filter(x => x.id !== l.id);
                                setLeads(up);
                                localStorage.setItem(STORAGE_KEY, JSON.stringify(up));
                              }}
                              className="text-red-400 hover:text-red-600 transition-colors p-2"
                             >
                               <Trash2 size={18} />
                             </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
                    <Users size={64} className="opacity-20" />
                    <p className="font-bold">Ancora nessun lead. Inizia a promuovere su TikTok!</p>
                  </div>
                )}
              </div>
              
              <div className="p-8 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">DDPaiFlow Admin Tool v1.0</p>
                <button 
                  onClick={clearLeads}
                  disabled={leads.length === 0}
                  className="text-red-500 hover:text-red-700 font-bold text-xs uppercase tracking-widest"
                >
                  Svuota Database
                </button>
              </div>
            </div>
          </div>
        )}
      </footer>
    </div>
  );
};

export default App;
