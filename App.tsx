import React, { useState } from 'react';
import { 
  Banknote, 
  CalendarDays, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  Menu,
  X,
  Gem,
  CreditCard,
  Utensils,
  Phone
} from 'lucide-react';
import LoanSimulator from './components/LoanSimulator';
import ChatAssistant from './components/ChatAssistant';
import NeuralBackground from './components/NeuralBackground';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/5511964541758?text=Ol%C3%A1!%20Gostaria%20de%20fazer%20uma%20simula%C3%A7%C3%A3o%20de%20empr%C3%A9stimo.', '_blank');
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const interest = formData.get('interest');
    const amount = formData.get('amount');
    
    const text = `Olá! Me chamo ${name}. Gostaria de solicitar R$ ${amount} na modalidade ${interest}. Poderiam me passar mais informações?`;
    const url = `https://wa.me/5511964541758?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-gold-500 selection:text-navy-950 relative">
      {/* Interactive Background */}
      <NeuralBackground />

      {/* Navigation */}
      <nav className="bg-navy-900/80 backdrop-blur-md border-b border-navy-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.postimg.cc/dQgTRXVb/Whats-App-Image-2025-11-30-at-14-13-28-removebg-preview.png" 
                alt="CredFácil Logo" 
                className="h-16 w-auto" 
              />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#benefits" className="text-gray-300 hover:text-gold-400 transition-colors font-medium text-sm tracking-wide uppercase">Vantagens</a>
              <a href="#products" className="text-gray-300 hover:text-gold-400 transition-colors font-medium text-sm tracking-wide uppercase">Modalidades</a>
              <a href="#simulator" className="text-gray-300 hover:text-gold-400 transition-colors font-medium text-sm tracking-wide uppercase">Simulador</a>
              <button 
                onClick={handleWhatsAppClick}
                className="bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 px-6 py-2.5 rounded-full font-bold hover:shadow-lg hover:shadow-gold-500/30 transition-all transform hover:-translate-y-0.5"
              >
                Solicitar Agora
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gold-400 hover:text-white">
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-navy-900 border-t border-navy-800 p-4 space-y-4">
             <a href="#benefits" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-gold-400">Vantagens</a>
             <a href="#products" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-gold-400">Modalidades</a>
             <a href="#simulator" onClick={() => setMobileMenuOpen(false)} className="block text-gray-300 hover:text-gold-400">Simulador</a>
             <button 
              onClick={() => {
                handleWhatsAppClick();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-gold-500 text-navy-950 px-5 py-3 rounded-lg font-bold"
             >
                Solicitar Agora
              </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        className="relative overflow-hidden pt-20 pb-28 lg:pt-32 lg:pb-40 bg-cover bg-center bg-no-repeat z-10"
        style={{ backgroundImage: 'url(https://i.postimg.cc/HW53GbRj/Banner-Paisagem-Sorteio-Pai-Premiado-Moderno-Azul-E-Laranja-(1).png)' }}
      >
        {/* Dark overlay for text readability, slightly transparent to show bg if image allows, but image is opaque */}
        <div className="absolute top-0 left-0 w-full h-full bg-navy-950/75"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-navy-800/80 border border-navy-700 text-gold-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-8 shadow-xl backdrop-blur-sm">
              <Gem className="w-3 h-3" /> Soluções Financeiras Premium
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-8 leading-tight">
              Crédito Rápido <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300">e Fácil</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Planos exclusivos com pagamentos <strong>diários, semanais, mensais, no cartão</strong> e compra de <strong>vales</strong>. A parceria ideal para alavancar seu negócio ou realizar seus sonhos.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-5">
              <a href="#simulator" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-navy-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 md:text-lg shadow-lg shadow-gold-500/20 transition-all hover:scale-105">
                Simular Empréstimo <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <a href="#products" className="inline-flex items-center justify-center px-8 py-4 border border-navy-700 text-base font-bold rounded-full text-gray-300 bg-navy-900/80 hover:bg-navy-800 hover:text-white md:text-lg transition-all backdrop-blur-sm">
                Nossas Modalidades
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Modalities Section */}
      <section id="products" className="py-24 bg-navy-900/80 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Modalidades Flexíveis</h2>
            <div className="h-1 w-20 bg-gold-500 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Escolha o plano que se adapta perfeitamente ao fluxo financeiro da sua empresa ou família.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {/* Daily */}
            <div className="bg-navy-950/80 backdrop-blur-md p-8 rounded-2xl border border-navy-800 hover:border-gold-600/50 transition-all group hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 w-full md:w-[45%] lg:w-[30%]">
              <div className="bg-navy-900 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors duration-300">
                <Clock className="text-gold-500 w-7 h-7 group-hover:text-navy-950 transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Plano Diário</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Parcelas reduzidas cobradas diariamente. Ideal para comerciantes.
              </p>
              <ul className="space-y-3 text-sm text-gray-500 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-gold-500" /> <span className="text-gray-300">Giro rápido</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-gold-500" /> <span className="text-gray-300">Sem acúmulo</span></li>
              </ul>
              <a href="#simulator" className="text-gold-400 font-bold text-sm hover:text-gold-300 flex items-center gap-1 group-hover:gap-2 transition-all">
                SIMULAR AGORA <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Weekly */}
            <div className="bg-navy-950/80 backdrop-blur-md p-8 rounded-2xl border border-navy-800 hover:border-blue-500/50 transition-all group hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 w-full md:w-[45%] lg:w-[30%]">
               <div className="bg-navy-900 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                <CalendarDays className="text-blue-500 w-7 h-7 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Plano Semanal</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Pagamentos semanais para quem fecha caixa sexta ou sábado.
              </p>
              <ul className="space-y-3 text-sm text-gray-500 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> <span className="text-gray-300">Maior controle</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-500" /> <span className="text-gray-300">Autônomos</span></li>
              </ul>
              <a href="#simulator" className="text-blue-400 font-bold text-sm hover:text-blue-300 flex items-center gap-1 group-hover:gap-2 transition-all">
                SIMULAR AGORA <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Monthly */}
            <div className="bg-navy-950/80 backdrop-blur-md p-8 rounded-2xl border border-navy-800 hover:border-white/20 transition-all group hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 w-full md:w-[45%] lg:w-[30%]">
               <div className="bg-navy-900 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-white transition-colors duration-300">
                <Banknote className="text-white w-7 h-7 group-hover:text-navy-950 transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Plano Mensal</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Pagamento único em 30 dias.
              </p>
              <ul className="space-y-3 text-sm text-gray-500 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-white" /> <span className="text-gray-300">Pagamento único</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-white" /> <span className="text-gray-300">Vencimento em 30 dias</span></li>
              </ul>
              <a href="#simulator" className="text-white font-bold text-sm hover:text-gray-300 flex items-center gap-1 group-hover:gap-2 transition-all">
                SIMULAR AGORA <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Credit Card */}
            <div className="bg-navy-950/80 backdrop-blur-md p-8 rounded-2xl border border-navy-800 hover:border-gold-300/50 transition-all group hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 relative w-full md:w-[45%] lg:w-[30%]">
               <div className="absolute top-0 right-0 bg-gold-600/30 text-gold-200 text-[10px] px-2 py-1 rounded-bl-lg rounded-tr-lg font-bold border-l border-b border-gold-600">NOVIDADE</div>
               <div className="bg-navy-900 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-300 transition-colors duration-300">
                <CreditCard className="text-gold-300 w-7 h-7 group-hover:text-navy-950 transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">No Cartão</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Utilize o limite do seu cartão de crédito. Aprovação imediata.
              </p>
              <ul className="space-y-3 text-sm text-gray-500 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-gold-300" /> <span className="text-gray-300">Menores taxas</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-gold-300" /> <span className="text-gray-300">Até 12x</span></li>
              </ul>
              <a href="#simulator" className="text-gold-300 font-bold text-sm hover:text-gold-200 flex items-center gap-1 group-hover:gap-2 transition-all">
                SIMULAR AGORA <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Voucher Buying (New) */}
            <div className="bg-navy-950/80 backdrop-blur-md p-8 rounded-2xl border border-navy-800 hover:border-green-500/50 transition-all group hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/50 relative w-full md:w-[45%] lg:w-[30%]">
               <div className="absolute top-0 right-0 bg-green-600/30 text-green-200 text-[10px] px-2 py-1 rounded-bl-lg rounded-tr-lg font-bold border-l border-b border-green-600">COMPRA</div>
               <div className="bg-navy-900 w-14 h-14 rounded-full flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors duration-300">
                <Utensils className="text-green-500 w-7 h-7 group-hover:text-navy-950 transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white">Antecipação de Vales</h3>
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                Transforme seu saldo de Vale Alimentação ou Refeição em dinheiro na hora.
              </p>
              <ul className="space-y-3 text-sm text-gray-500 mb-8">
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-500" /> <span className="text-gray-300">PIX Imediato</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-500" /> <span className="text-gray-300">Melhor cotação</span></li>
              </ul>
              <a href="#benefits" className="text-green-400 font-bold text-sm hover:text-green-300 flex items-center gap-1 group-hover:gap-2 transition-all">
                COTAR AGORA <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Simulator Section */}
      <section className="py-24 bg-navy-950/80 relative z-10 backdrop-blur-sm">
        {/* Background glow behind simulator */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-navy-800/20 blur-3xl rounded-full -z-0"></div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <LoanSimulator />
        </div>
      </section>

      {/* Why Us / Value Prop */}
      <section id="benefits" className="py-24 bg-gradient-to-b from-navy-900/90 to-black/90 text-white relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Por que escolher a <span className="text-gold-500">CredFácil</span>?</h2>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                Somos especialistas em crédito rápido e descomplicado. Nossa missão é fornecer o capital que você precisa com transparência absoluta.
              </p>
              
              <div className="space-y-8">
                <div className="flex gap-5 group">
                  <div className="bg-navy-800 p-4 rounded-xl h-fit border border-navy-700 group-hover:border-gold-500/50 transition-colors">
                    <ShieldCheck className="text-gold-500 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 group-hover:text-gold-400 transition-colors">Segurança de Dados</h4>
                    <p className="text-gray-400 text-sm">Criptografia de ponta a ponta. Nunca pedimos depósitos antecipados.</p>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="bg-navy-800 p-4 rounded-xl h-fit border border-navy-700 group-hover:border-gold-500/50 transition-colors">
                    <Clock className="text-gold-500 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 group-hover:text-gold-400 transition-colors">Agilidade no PIX</h4>
                    <p className="text-gray-400 text-sm">Aprovação expressa. Dinheiro na conta em até uma hora.</p>
                  </div>
                </div>

                <div className="flex gap-5 group">
                  <div className="bg-navy-800 p-4 rounded-xl h-fit border border-navy-700 group-hover:border-gold-500/50 transition-colors">
                    <CheckCircle2 className="text-gold-500 w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 group-hover:text-gold-400 transition-colors">Transparência</h4>
                    <p className="text-gray-400 text-sm">Sem letras miúdas. Você sabe exatamente o custo total da operação.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy-800/80 backdrop-blur-md rounded-3xl p-8 border border-navy-700 shadow-2xl relative">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-gold-500 text-navy-950 px-4 py-1 rounded-full font-bold text-sm shadow-lg">
                Atendimento Prioritário
              </div>
              <h3 className="text-2xl font-bold mb-2 text-white">Solicite Contato</h3>
              <p className="text-gray-400 mb-8 text-sm">Preencha o formulário e um especialista entrará em contato via WhatsApp.</p>
              
              <form className="space-y-5" onSubmit={handleFormSubmit}>
                <div>
                  <label className="block text-xs font-bold text-gold-500 uppercase tracking-wider mb-2">Nome Completo</label>
                  <input required name="name" type="text" className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent focus:outline-none transition-all placeholder-navy-700" placeholder="Digite seu nome" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gold-500 uppercase tracking-wider mb-2">WhatsApp (com DDD)</label>
                  <input required name="phone" type="tel" className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent focus:outline-none transition-all placeholder-navy-700" placeholder="(00) 00000-0000" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gold-500 uppercase tracking-wider mb-2">Valor Desejado (R$)</label>
                  <input required name="amount" type="number" className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent focus:outline-none transition-all placeholder-navy-700" placeholder="Ex: 1000" />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gold-500 uppercase tracking-wider mb-2">Interesse</label>
                   <div className="relative">
                     <select name="interest" className="w-full bg-navy-950 border border-navy-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-gold-500 focus:border-transparent focus:outline-none appearance-none">
                       <option value="Empréstimo Diário">Empréstimo Diário</option>
                       <option value="Empréstimo Semanal">Empréstimo Semanal</option>
                       <option value="Empréstimo Mensal">Empréstimo Mensal</option>
                       <option value="Empréstimo Cartão de Crédito">Empréstimo Cartão de Crédito</option>
                       <option value="Venda de Vale Alimentação/Refeição">Venda de Vale Alimentação/Refeição</option>
                     </select>
                     <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                       <ArrowRight className="w-4 h-4 text-gray-500 rotate-90" />
                     </div>
                   </div>
                </div>
                <button type="submit" className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-4 rounded-lg transition-all shadow-lg shadow-gold-500/20 mt-4 hover:scale-[1.02]">
                  ENVIAR SOLICITAÇÃO
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-950/90 border-t border-navy-900 py-12 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center mb-8">
            <div className="flex items-center gap-2">
               <img 
                  src="https://i.postimg.cc/dQgTRXVb/Whats-App-Image-2025-11-30-at-14-13-28-removebg-preview.png" 
                  alt="CredFácil Logo" 
                  className="h-14 w-auto" 
                />
            </div>
            <div className="flex flex-col md:items-center space-y-2 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500" />
                <span>WhatsApp 1: <a href="https://wa.me/5511964541758" className="hover:text-gold-400">(11) 96454-1758</a></span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gold-500" />
                <span>WhatsApp 2: <a href="https://wa.me/5541998922519" className="hover:text-gold-400">(41) 99892-2519</a></span>
              </div>
            </div>
            <div className="flex space-x-6 md:justify-end">
              <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors">Termos de Uso</a>
              <a href="#" className="text-gray-500 hover:text-gold-500 transition-colors">Privacidade</a>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-navy-900">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} CredFácil. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Chat Assistant */}
      <ChatAssistant />
    </div>
  );
}

export default App;
