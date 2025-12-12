import React, { useState } from 'react';
import { 
  Video, Image as ImageIcon, Layout, User, 
  CreditCard, Home, Menu, X, Coins, Settings, ArrowRight, CheckCircle2, Zap
} from 'lucide-react';
import VideoStudio from './components/VideoStudio';
import ImageStudio from './components/ImageStudio';
import { AppView, UserStats } from './types';

const App: React.FC = () => {
  // Start on Website view to fulfill "Website complete" requirement
  const [currentView, setCurrentView] = useState<AppView>(AppView.WEBSITE);
  const [userStats, setUserStats] = useState<UserStats>({
    credits: 1500,
    projectsCreated: 12,
    hoursSaved: 48,
    plan: 'Pro'
  });

  const renderView = () => {
    switch (currentView) {
      case AppView.WEBSITE:
        return <LandingPage onEnterApp={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.VIDEO_STUDIO:
        return <VideoStudio />;
      case AppView.THUMBNAIL_STUDIO:
        return <ImageStudio mode="THUMBNAIL" />;
      case AppView.IMAGE_STUDIO:
        return <ImageStudio mode="IMAGE" />;
      case AppView.CHARACTER_STUDIO:
        return <ImageStudio mode="CHARACTER" />;
      case AppView.PRICING:
        return <PricingView />;
      default:
        return <Dashboard onViewChange={setCurrentView} stats={userStats} />;
    }
  };

  // If on Website view, render without Sidebar
  if (currentView === AppView.WEBSITE) {
    return renderView();
  }

  return (
    <div className="flex h-screen bg-black text-white font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-64 bg-[#0a0a0f] border-r border-gray-800 flex flex-col justify-between shrink-0 transition-all duration-300">
        <div>
          <div 
            className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-gray-800 cursor-pointer"
            onClick={() => setCurrentView(AppView.WEBSITE)}
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-lg flex items-center justify-center font-bold text-black text-xs mr-0 lg:mr-3">
              TD
            </div>
            <span className="hidden lg:block font-display font-bold tracking-wider text-sm">TROPA DIGITAL</span>
          </div>

          <nav className="mt-8 flex flex-col gap-2 px-2 lg:px-4">
            <NavItem 
              icon={<Home size={20} />} 
              label="Início" 
              active={currentView === AppView.DASHBOARD} 
              onClick={() => setCurrentView(AppView.DASHBOARD)} 
            />
            <div className="my-2 border-t border-gray-800 mx-2"></div>
            <NavItem 
              icon={<Video size={20} />} 
              label="Criar Vídeo" 
              active={currentView === AppView.VIDEO_STUDIO} 
              onClick={() => setCurrentView(AppView.VIDEO_STUDIO)} 
            />
            <NavItem 
              icon={<Layout size={20} />} 
              label="Thumbnails" 
              active={currentView === AppView.THUMBNAIL_STUDIO} 
              onClick={() => setCurrentView(AppView.THUMBNAIL_STUDIO)} 
            />
            <NavItem 
              icon={<ImageIcon size={20} />} 
              label="Imagens" 
              active={currentView === AppView.IMAGE_STUDIO} 
              onClick={() => setCurrentView(AppView.IMAGE_STUDIO)} 
            />
            <NavItem 
              icon={<User size={20} />} 
              label="Personagens" 
              active={currentView === AppView.CHARACTER_STUDIO} 
              onClick={() => setCurrentView(AppView.CHARACTER_STUDIO)} 
            />
          </nav>
        </div>

        <div className="p-4 border-t border-gray-800">
          <NavItem 
            icon={<CreditCard size={20} />} 
            label="Planos" 
            active={currentView === AppView.PRICING} 
            onClick={() => setCurrentView(AppView.PRICING)}
            special
          />
          <div className="mt-4 hidden lg:flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
               <User size={14} />
            </div>
            <div className="flex-1 overflow-hidden">
               <div className="text-xs font-bold truncate">Usuário Criador</div>
               <div className="text-[10px] text-gray-500 flex items-center gap-1">
                 <Coins size={8} className="text-yellow-500" /> {userStats.credits}
               </div>
            </div>
            <Settings size={16} className="text-gray-500 cursor-pointer hover:text-white" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-hidden">
        {renderView()}
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick, special }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 group
      ${active ? 'bg-neon-blue/10 text-neon-blue' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
      ${special ? 'bg-gradient-to-r from-neon-purple/20 to-blue-600/20 text-white border border-neon-purple/30 hover:border-neon-purple' : ''}
    `}
  >
    <div className={`${active ? 'text-neon-blue' : 'text-gray-500 group-hover:text-white'}`}>
      {icon}
    </div>
    <span className="hidden lg:block text-sm font-medium">{label}</span>
    {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-blue hidden lg:block shadow-[0_0_8px_#00f0ff]"></div>}
  </button>
);

// --- Landing Page Component ---
const LandingPage = ({ onEnterApp }: { onEnterApp: () => void }) => {
    return (
        <div className="h-screen w-full bg-[#050508] text-white overflow-y-auto font-sans scroll-smooth">
            {/* Nav */}
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-gradient-to-tr from-neon-blue to-neon-purple rounded-lg flex items-center justify-center font-bold text-black text-xs">TD</div>
                     <span className="font-display font-bold text-lg tracking-wider">TROPA DIGITAL</span>
                </div>
                <div className="hidden md:flex gap-8 text-sm text-gray-400">
                    <a href="#features" className="hover:text-white transition-colors">Recursos</a>
                    <a href="#demo" className="hover:text-white transition-colors">Demo</a>
                    <a href="#pricing" className="hover:text-white transition-colors">Preços</a>
                </div>
                <button 
                    onClick={onEnterApp}
                    className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-neon-blue hover:shadow-[0_0_20px_#00f0ff] transition-all"
                >
                    Entrar no App
                </button>
            </nav>

            {/* Hero */}
            <header className="relative py-24 px-6 text-center overflow-hidden">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/20 blur-[120px] rounded-full pointer-events-none"></div>
                 <div className="relative z-10 max-w-4xl mx-auto">
                     <div className="inline-block border border-neon-purple/50 bg-neon-purple/10 px-4 py-1 rounded-full text-neon-purple text-xs font-bold mb-6 animate-pulse">
                         NOVO: Motor Veo 3.1 Disponível
                     </div>
                     <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight">
                         Crie Conteúdo Viral <br/>
                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Na Velocidade da Luz</span>
                     </h1>
                     <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                         O Tropa Digital Studio é a plataforma completa para creators. Gere vídeos, thumbnails e personagens 3D em segundos com IA generativa de ponta.
                     </p>
                     <button 
                        onClick={onEnterApp}
                        className="group relative bg-gradient-to-r from-neon-blue to-blue-600 px-8 py-4 rounded-lg font-bold text-lg inline-flex items-center gap-3 overflow-hidden"
                     >
                         <span className="relative z-10">Começar Agora Grátis</span>
                         <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" />
                         <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                     </button>
                 </div>
            </header>

            {/* Features Grid */}
            <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard 
                        icon={<Video size={32} className="text-neon-blue" />}
                        title="Vídeos com Veo"
                        desc="Crie vídeos realistas em 1080p usando o modelo Veo do Google. Texto para vídeo em segundos."
                    />
                    <FeatureCard 
                        icon={<Layout size={32} className="text-neon-purple" />}
                        title="Thumbnails Virais"
                        desc="IA treinada em milhões de views para gerar capas que clicam. Otimização automática de CTR."
                    />
                    <FeatureCard 
                        icon={<User size={32} className="text-pink-500" />}
                        title="Personagens 3D"
                        desc="Crie seu próprio avatar virtual. Rigging automático e consistência de estilo."
                    />
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-900 py-10 text-center text-gray-600 text-sm">
                <p>&copy; 2025 Tropa Digital Studio. Todos os direitos reservados.</p>
            </footer>
        </div>
    )
}

const FeatureCard = ({ icon, title, desc }: any) => (
    <div className="bg-[#13131f] border border-gray-800 p-8 rounded-2xl hover:border-gray-600 transition-colors">
        <div className="bg-gray-900 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold font-display mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{desc}</p>
    </div>
);

const Dashboard = ({ onViewChange, stats }: any) => (
  <div className="h-full overflow-y-auto bg-black p-8">
     {/* Hero Stats */}
     <div className="mb-10">
        <h1 className="text-3xl font-display font-bold text-white mb-2">Bem-vindo de volta, Creator.</h1>
        <p className="text-gray-500">Aqui está o que está acontecendo no seu estúdio hoje.</p>
     </div>

     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard icon={<Video className="text-neon-blue" />} label="Projetos" value={stats.projectsCreated} />
        <StatCard icon={<Coins className="text-yellow-500" />} label="Créditos Restantes" value={stats.credits} />
        <StatCard icon={<Settings className="text-neon-purple" />} label="Horas Economizadas" value={`${stats.hoursSaved}h`} />
     </div>

     <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><div className="w-1 h-6 bg-neon-blue rounded"></div> Ações Rápidas</h2>
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ActionCard 
          title="Novo Vídeo" 
          desc="Crie vídeos longos ou shorts" 
          icon={<Video size={32} />} 
          color="blue"
          onClick={() => onViewChange(AppView.VIDEO_STUDIO)}
        />
        <ActionCard 
          title="Thumbnail Viral" 
          desc="Designs 4K de alto CTR" 
          icon={<Layout size={32} />} 
          color="purple"
          onClick={() => onViewChange(AppView.THUMBNAIL_STUDIO)}
        />
        <ActionCard 
          title="Gerar Imagem" 
          desc="Realista, Anime, 3D" 
          icon={<ImageIcon size={32} />} 
          color="green"
          onClick={() => onViewChange(AppView.IMAGE_STUDIO)}
        />
        <ActionCard 
          title="Personagens" 
          desc="Avatares 3D Customizados" 
          icon={<User size={32} />} 
          color="pink"
          onClick={() => onViewChange(AppView.CHARACTER_STUDIO)}
        />
     </div>

     <div className="mt-12">
        <h2 className="text-xl font-bold mb-6">Criações Recentes</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {[1,2,3,4].map(i => (
             <div key={i} className="aspect-video bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-neon-blue transition-colors group relative cursor-pointer">
                <img src={`https://picsum.photos/400/225?random=${i+10}`} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent">
                  <span className="text-xs font-bold">Projeto Alpha {i}</span>
                </div>
             </div>
           ))}
        </div>
     </div>
  </div>
);

const StatCard = ({ icon, label, value }: any) => (
  <div className="bg-[#13131f] border border-gray-800 p-6 rounded-xl flex items-center gap-4">
    <div className="p-3 bg-gray-900 rounded-lg">{icon}</div>
    <div>
      <div className="text-2xl font-display font-bold">{value}</div>
      <div className="text-sm text-gray-500 uppercase tracking-wide">{label}</div>
    </div>
  </div>
);

const ActionCard = ({ title, desc, icon, color, onClick }: any) => {
  const colors: any = {
    blue: "hover:border-neon-blue hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]",
    purple: "hover:border-neon-purple hover:shadow-[0_0_20px_rgba(188,19,254,0.2)]",
    green: "hover:border-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]",
    pink: "hover:border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)]"
  };

  return (
    <button onClick={onClick} className={`bg-[#13131f] border border-gray-800 p-6 rounded-xl text-left transition-all duration-300 group ${colors[color]}`}>
      <div className={`mb-4 text-gray-400 group-hover:text-white transition-colors`}>{icon}</div>
      <h3 className="text-lg font-bold font-display mb-1">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </button>
  );
}

const PricingView = () => (
  <div className="h-full overflow-y-auto p-10 bg-black text-center">
    <h1 className="text-4xl font-display font-bold mb-4">Escolha seu Poder</h1>
    <p className="text-gray-400 mb-12">Desbloqueie todo o potencial da IA com Tropa Digital Pro</p>

    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {/* Free */}
      <div className="bg-[#13131f] p-8 rounded-2xl border border-gray-800 flex flex-col">
        <h3 className="text-xl font-bold text-gray-400">Iniciante</h3>
        <div className="text-4xl font-bold my-4">R$ 0 <span className="text-sm font-normal text-gray-500">/mês</span></div>
        <ul className="text-left space-y-3 text-sm text-gray-400 mb-8 flex-1">
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> 5 Shorts / mês</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> Velocidade Padrão</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> Exportação 720p</li>
        </ul>
        <button className="w-full py-3 rounded-lg border border-gray-700 hover:bg-gray-800 transition-colors">Plano Atual</button>
      </div>

      {/* Pro */}
      <div className="bg-[#1a1a2e] p-8 rounded-2xl border border-neon-blue relative transform scale-105 shadow-[0_0_40px_rgba(0,240,255,0.1)] flex flex-col">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neon-blue text-black font-bold px-4 py-1 rounded-full text-xs flex items-center gap-1"><Zap size={10} fill="black" /> MAIS POPULAR</div>
        <h3 className="text-xl font-bold text-neon-blue">Creator Pro</h3>
        <div className="text-4xl font-bold my-4">R$ 49 <span className="text-sm font-normal text-gray-500">/mês</span></div>
        <ul className="text-left space-y-3 text-sm text-gray-300 mb-8 flex-1">
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-neon-blue" /> Vídeos de 15min</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-neon-blue" /> Gerações Ilimitadas</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-neon-blue" /> Thumbnails 4K</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-neon-blue" /> Rigging de Personagens</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-neon-blue" /> Acesso ao Modelo Veo</li>
        </ul>
        <button className="w-full py-3 rounded-lg bg-neon-blue text-black font-bold hover:shadow-[0_0_20px_#00f0ff] transition-all">Assinar Agora</button>
      </div>

      {/* Enterprise */}
      <div className="bg-[#13131f] p-8 rounded-2xl border border-gray-800 flex flex-col">
        <h3 className="text-xl font-bold text-neon-purple">Studio</h3>
        <div className="text-4xl font-bold my-4">R$ 199 <span className="text-sm font-normal text-gray-500">/mês</span></div>
        <ul className="text-left space-y-3 text-sm text-gray-400 mb-8 flex-1">
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> Tudo do Pro</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> Acesso via API</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> Suporte Prioritário</li>
          <li className="flex gap-2"><CheckCircle2 size={16} className="text-white" /> White Label</li>
        </ul>
        <button className="w-full py-3 rounded-lg border border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-white transition-colors">Falar com Vendas</button>
      </div>
    </div>
  </div>
);

export default App;