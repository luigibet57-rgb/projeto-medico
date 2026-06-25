import { useState } from 'react';
import { 
  Calendar, 
  MessageCircle, 
  CreditCard, 
  Users, 
  Award, 
  Search, 
  Syringe, 
  ClipboardList, 
  Activity, 
  X 
} from 'lucide-react';

export default function App() {
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', service: '' });
  const [paymentData, setPaymentData] = useState({ cardName: '', cardNumber: '', expiry: '', cvc: '' });

  const handleScheduleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentChange = (e) => {
    let value = e.target.value.replace(/\s/g, '');
    if (e.target.name === 'cardNumber') value = value.replace(/(.{4})/g, '$1 ').trim();
    setPaymentData({ ...paymentData, [e.target.name]: value });
  };

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    alert(`Agendamento solicitado!\nNome: ${formData.name}\nData: ${formData.date}\nServiço: ${formData.service}`);
    setShowScheduleModal(false);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    alert('Pagamento processado com sucesso! (Demonstração)\nValor: R$ 299,00');
    setShowPaymentModal(false);
  };

  const services = [
    { Icon: Search, title: 'Consulta Geral', desc: 'Avaliação completa e diagnóstico preciso' },
    { Icon: Syringe, title: 'Vacinação', desc: 'Programa completo de imunização' },
    { Icon: ClipboardList, title: 'Exames', desc: 'Solicitação e interpretação de exames' },
    { Icon: Activity, title: 'Monitoramento', desc: 'Acompanhamento de saúde continuado' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      {/* NAVBAR & HERO */}
      <header className="bg-[#6CA4DD] text-white">
        <nav className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight">Dr. Carlos Medina</div>
          <div className="hidden md:flex gap-8 font-medium">
            <a href="#servicos" className="hover:text-[#44DBD5] transition">Serviços</a>
            <a href="#sobre" className="hover:text-[#44DBD5] transition">Sobre</a>
            <a href="#contato" className="hover:text-[#44DBD5] transition">Contato</a>
          </div>
        </nav>

        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">Sua Saúde é Nossa Prioridade</h1>
          <p className="text-xl md:text-2xl mb-10 text-white/90 font-light max-w-2xl mx-auto">Atendimento médico de excelência com uma abordagem humanizada e personalizada.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowScheduleModal(true)}
              className="bg-[#09856D] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#1CB795] transition shadow-lg flex items-center justify-center gap-2"
            >
              <Calendar size={20} /> Agendar Consulta
            </button>
            <a
              href="https://wa.me"
              target="_blank"
              className="bg-white text-[#09856D] px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition shadow-lg flex items-center justify-center gap-2"
            >
              <MessageCircle size={20} /> WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* MÉTRICAS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-black text-[#09856D]">15+</div>
            <p className="text-gray-600">Anos de Experiência</p>
          </div>
          <div>
            <div className="text-4xl font-black text-[#09856D]">5k+</div>
            <p className="text-gray-600">Pacientes</p>
          </div>
          <div>
            <div className="text-4xl font-black text-[#09856D]">98%</div>
            <p className="text-gray-600">Satisfação</p>
          </div>
          <div>
            <div className="text-4xl font-black text-[#09856D]">24/7</div>
            <p className="text-gray-600">Suporte</p>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Nossos Serviços</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-gray-100 hover:border-[#44DBD5] shadow-sm hover:shadow-xl transition-all group">
              <div className="mb-6 p-4 bg-[#44DBD5]/10 rounded-xl w-fit group-hover:bg-[#44DBD5]/20">
                <service.Icon size={32} className="text-[#09856D]" />
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PERFIL */}
      <section id="sobre" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 bg-[#6CA4DD] rounded-2xl rotate-3 opacity-20"></div>
            <img 
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800" 
              alt="Médico" 
              className="relative rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">Dr. Carlos Medina</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Especialista em Clínica Médica com mais de 15 anos de atuação. Focado em um atendimento humanizado, 
              onde o paciente é ouvido com calma e cada detalhe importa para um diagnóstico preciso.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4">
                <Award className="text-[#09856D]" />
                <span className="font-medium text-gray-700">CRM 123456 - Especialista em Medicina Interna</span>
              </div>
              <div className="flex items-center gap-4">
                <Users className="text-[#09856D]" />
                <span className="font-medium text-gray-700">Atendimento Humanizado e Personalizado</span>
              </div>
            </div>
            <button 
              onClick={() => setShowPaymentModal(true)}
              className="bg-[#6CA4DD] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#5993CC] transition flex items-center gap-2"
            >
              <CreditCard size={20} /> Pagar Consulta Online
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contato" className="bg-[#4D555D] text-white py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-bold text-xl mb-2">Dr. Carlos Medina</p>
          <p className="opacity-70">© 2024 Todos os direitos reservados.</p>
          <p className="mt-4 text-sm opacity-50">contato@drcarlosmedina.com.br</p>
        </div>
      </footer>

      {/* MODAL AGENDAMENTO */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => setShowScheduleModal(false)} className="absolute right-6 top-6 text-gray-400 hover:text-gray-600"><X /></button>
            <h2 className="text-2xl font-bold mb-6">Agendar Consulta</h2>
            <form onSubmit={handleScheduleSubmit} className="space-y-4">
              <input type="text" name="name" placeholder="Seu Nome" required className="w-full p-4 bg-gray-50 border-none rounded-xl" onChange={handleScheduleChange} />
              <input type="date" name="date" required className="w-full p-4 bg-gray-50 border-none rounded-xl" onChange={handleScheduleChange} />
              <select name="service" required className="w-full p-4 bg-gray-50 border-none rounded-xl" onChange={handleScheduleChange}>
                <option value="">Selecione o Serviço</option>
                {services.map((s, i) => <option key={i} value={s.title}>{s.title}</option>)}
              </select>
              <button type="submit" className="w-full bg-[#09856D] text-white py-4 rounded-xl font-bold shadow-lg">Confirmar Agora</button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL PAGAMENTO */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 relative shadow-2xl">
            <button onClick={() => setShowPaymentModal(false)} className="absolute right-6 top-6 text-gray-400 hover:text-gray-600"><X /></button>
            <h2 className="text-2xl font-bold mb-2">Pagamento Online</h2>
            <p className="text-[#09856D] font-bold mb-6 text-xl">R$ 299,00</p>
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <input type="text" name="cardName" placeholder="Nome no Cartão" required className="w-full p-4 bg-gray-50 border-none rounded-xl" />
              <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" maxLength="19" required className="w-full p-4 bg-gray-50 border-none rounded-xl" value={paymentData.cardNumber} onChange={handlePaymentChange} />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="MM/AA" maxLength="5" required className="p-4 bg-gray-50 border-none rounded-xl" />
                <input type="text" placeholder="CVC" maxLength="3" required className="p-4 bg-gray-50 border-none rounded-xl" />
              </div>
              <button type="submit" className="w-full bg-[#6CA4DD] text-white py-4 rounded-xl font-bold shadow-lg">Pagar Agora</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}