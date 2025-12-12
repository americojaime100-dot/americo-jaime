import React, { useState, useEffect } from 'react';
import { Video, Film, Wand2, Play, Pause, SkipForward, Download, Layers, Music, Type, AlertCircle } from 'lucide-react';
import { generateScriptInfo, generateVeoVideo } from '../services/geminiService';
import { GenerationStatus, VideoFormat } from '../types';

const VideoStudio: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<VideoFormat>(VideoFormat.PORTRAIT_9_16);
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [generatedScript, setGeneratedScript] = useState<string>('');
  
  // Timeline State (Simulated)
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // Veo Key check logic
  const handleGenerate = async () => {
    if (!prompt) return;
    
    // Check for API Key Selection for Veo
    // Using cast to any to avoid TypeScript conflicting declaration issues if types are globally injected
    const win = window as any;
    if (win.aistudio) {
      const hasKey = await win.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        try {
          await win.aistudio.openSelectKey();
        } catch (e) {
          console.error("Seleção de chave falhou/cancelada", e);
          return;
        }
      }
    }

    setStatus(GenerationStatus.GENERATING);
    try {
      // 1. Generate Script/Concept first
      const script = await generateScriptInfo(`Crie um roteiro curto de vídeo viral para: ${prompt}. Formato: Descrição da cena seguido pelo texto da locução.`, 'video');
      setGeneratedScript(script);

      // 2. Generate Video Base
      const videoUrl = await generateVeoVideo(prompt, aspectRatio === VideoFormat.PORTRAIT_9_16 ? '9:16' : '16:9');
      if (videoUrl) {
        setGeneratedVideoUrl(videoUrl);
      } else {
        alert("A geração de vídeo não retornou resultado. Usando placeholder.");
        // Fallback for demo if API limits reached
        setGeneratedVideoUrl("https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4");
      }
      setStatus(GenerationStatus.COMPLETED);
    } catch (error: any) {
      console.error(error);
      
      // Handle "Requested entity was not found" error by prompting for key again
      if (error && error.message && error.message.includes("Requested entity was not found")) {
         const win = window as any;
         if (win.aistudio) {
            try {
               await win.aistudio.openSelectKey();
               alert("Por favor, selecione uma Chave API válida e tente novamente.");
            } catch (e) {
               console.error("Re-seleção falhou", e);
            }
         }
      }

      setStatus(GenerationStatus.FAILED);
      alert("Erro na geração. Verifique o console ou tente novamente.");
    }
  };

  return (
    <div className="flex h-full flex-col bg-neon-dark text-white overflow-hidden">
      {/* Header Toolbar */}
      <div className="h-16 border-b border-gray-800 bg-neon-panel flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Film className="text-neon-blue" />
          <h2 className="font-display font-bold text-xl tracking-wider">ESTÚDIO DE VÍDEO <span className="text-xs text-neon-purple align-top ml-1">IA PRO</span></h2>
        </div>
        <div className="flex gap-4">
           <button className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded text-sm font-semibold flex items-center gap-2 transition-colors">
             <Download size={16} /> Exportar 4K
           </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Tools */}
        <div className="w-80 border-r border-gray-800 bg-[#0e0e14] p-4 flex flex-col gap-6 overflow-y-auto">
          
          {/* Prompt Section */}
          <div className="space-y-3">
            <label className="text-sm text-gray-400 font-semibold">PROMPT IA</label>
            <textarea 
              className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-sm focus:border-neon-blue focus:outline-none transition-colors h-32 resize-none text-white placeholder-gray-600"
              placeholder="Descreva seu vídeo: 'Um comercial de tênis futurista em 3D, neon, cidade cyberpunk...'"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setAspectRatio(VideoFormat.PORTRAIT_9_16)}
                className={`p-2 rounded border text-xs font-bold transition-all ${aspectRatio === VideoFormat.PORTRAIT_9_16 ? 'border-neon-blue bg-neon-blue/10 text-neon-blue' : 'border-gray-700 text-gray-500 hover:border-gray-600'}`}
              >
                📱 TikTok (9:16)
              </button>
              <button 
                onClick={() => setAspectRatio(VideoFormat.LANDSCAPE_16_9)}
                className={`p-2 rounded border text-xs font-bold transition-all ${aspectRatio === VideoFormat.LANDSCAPE_16_9 ? 'border-neon-blue bg-neon-blue/10 text-neon-blue' : 'border-gray-700 text-gray-500 hover:border-gray-600'}`}
              >
                💻 YouTube (16:9)
              </button>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={status === GenerationStatus.GENERATING}
              className={`w-full py-3 rounded-lg font-bold flex justify-center items-center gap-2 transition-all ${status === GenerationStatus.GENERATING ? 'bg-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-neon-blue to-blue-600 hover:shadow-[0_0_15px_rgba(0,240,255,0.5)]'}`}
            >
              {status === GenerationStatus.GENERATING ? (
                <>Gerando...</>
              ) : (
                <><Wand2 size={18} /> GERAR VÍDEO</>
              )}
            </button>
            
            <div className="text-[10px] text-gray-500 flex gap-1 items-center bg-gray-900 p-2 rounded border border-gray-800">
               <AlertCircle size={10} />
               <span>Utiliza o modelo Veo 3.1. Requer chave API paga.</span>
            </div>
          </div>

          {/* Generated Script Display */}
          {generatedScript && (
            <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
              <h3 className="text-xs text-neon-purple font-bold mb-2">ROTEIRO IA</h3>
              <p className="text-xs text-gray-400 whitespace-pre-wrap max-h-40 overflow-y-auto font-mono">
                {generatedScript}
              </p>
            </div>
          )}

          {/* Assets Library (Mock) */}
          <div className="space-y-3">
             <label className="text-sm text-gray-400 font-semibold">BIBLIOTECA</label>
             <div className="grid grid-cols-3 gap-2">
                {[1,2,3,4,5,6].map((i) => (
                  <div key={i} className="aspect-square bg-gray-800 rounded hover:border-neon-blue border border-transparent cursor-pointer relative overflow-hidden group">
                     <img src={`https://picsum.photos/100/100?random=${i}`} alt="Asset" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Center: Preview & Timeline */}
        <div className="flex-1 flex flex-col bg-black relative">
          
          {/* Preview Area */}
          <div className="flex-1 flex items-center justify-center p-8 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 to-black">
            {generatedVideoUrl ? (
               <div className={`relative shadow-2xl ${aspectRatio === VideoFormat.PORTRAIT_9_16 ? 'h-[500px] w-[280px]' : 'w-[640px] h-[360px]'}`}>
                 <video 
                   src={generatedVideoUrl} 
                   className="w-full h-full object-cover rounded-lg border border-gray-800"
                   controls
                   autoPlay
                   loop
                 />
                 <div className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded text-xs text-white">Modo Preview</div>
               </div>
            ) : (
               <div className="text-center text-gray-600">
                 <Film size={48} className="mx-auto mb-4 opacity-20" />
                 <p>Configure e gere para visualizar o conteúdo</p>
               </div>
            )}
          </div>

          {/* Timeline Area */}
          <div className="h-64 bg-[#13131f] border-t border-gray-800 flex flex-col">
             {/* Timeline Toolbar */}
             <div className="h-10 border-b border-gray-800 flex items-center px-4 gap-4">
                <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-neon-blue transition-colors">
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <div className="text-xs font-mono text-neon-blue">00:00:12 / 00:01:00</div>
                <div className="flex-1"></div>
                <Layers size={14} className="text-gray-500" />
             </div>
             
             {/* Timeline Tracks */}
             <div className="flex-1 p-2 space-y-2 overflow-y-auto relative">
                {/* Time Ruler */}
                <div className="h-6 w-full border-b border-gray-700 flex text-[10px] text-gray-500 relative">
                   {[...Array(20)].map((_, i) => (
                     <div key={i} className="flex-1 border-l border-gray-800 pl-1">{i * 5}s</div>
                   ))}
                </div>

                {/* Video Track */}
                <div className="h-12 bg-gray-900 rounded border border-gray-700 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 bottom-0 bg-blue-900/40 w-1/3 border-r border-blue-500/50 flex items-center justify-center transition-all hover:bg-blue-900/60 cursor-pointer">
                    <span className="text-xs font-bold text-blue-200 truncate px-2">Cena 1 (Gerada por IA)</span>
                  </div>
                  <div className="absolute top-0 left-1/3 bottom-0 bg-purple-900/40 w-1/4 border-r border-purple-500/50"></div>
                </div>

                {/* Audio Track */}
                <div className="h-8 bg-gray-900 rounded border border-gray-700 relative flex items-center px-2">
                   <Music size={12} className="text-green-500 mr-2" />
                   <div className="h-4 w-full bg-gray-800 rounded overflow-hidden">
                      <div className="h-full w-2/3 bg-green-900/50"></div>
                   </div>
                </div>
                
                {/* Text Track */}
                <div className="h-8 bg-gray-900 rounded border border-gray-700 relative flex items-center px-2">
                   <Type size={12} className="text-yellow-500 mr-2" />
                   <div className="h-4 w-1/4 ml-10 bg-yellow-900/50 rounded"></div>
                </div>

                {/* Playhead */}
                <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-neon-blue z-20 shadow-[0_0_10px_#00f0ff] pointer-events-none">
                   <div className="w-3 h-3 -ml-1.5 bg-neon-blue rotate-45 -mt-1.5"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoStudio;