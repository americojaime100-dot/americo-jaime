import React, { useState } from 'react';
import { Image as ImageIcon, Download, RefreshCw, Wand2, User, Layout, Type } from 'lucide-react';
import { generateImageAssets, generateCharacterProfile } from '../services/geminiService';
import { GenerationStatus } from '../types';

interface ImageStudioProps {
  mode: 'THUMBNAIL' | 'IMAGE' | 'CHARACTER';
}

const ImageStudio: React.FC<ImageStudioProps> = ({ mode }) => {
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [characterData, setCharacterData] = useState<any>(null);

  // Defaults based on mode
  const getButtonLabel = () => {
    switch(mode) {
      case 'THUMBNAIL': return 'CRIAR THUMBNAIL';
      case 'CHARACTER': return 'FORJAR PERSONAGEM';
      default: return 'GERAR IMAGEM';
    }
  };

  const getSystemPrefix = () => {
    switch(mode) {
      case 'THUMBNAIL': return 'Youtube thumbnail, high CTR, 4k, hyper realistic, text overlay style, bold colors: ';
      case 'CHARACTER': return '3D Character design, full body render, pixar style or unreal engine 5 render, neutral background, T-pose or action pose: ';
      default: return 'High quality masterpiece, 8k, detailed: ';
    }
  };

  const handleGenerate = async () => {
    if (!prompt) return;
    setStatus(GenerationStatus.GENERATING);
    setResultImage(null);
    setCharacterData(null);

    try {
      const fullPrompt = `${getSystemPrefix()} ${prompt}`;
      
      // Parallel execution for character mode (Image + JSON Data)
      if (mode === 'CHARACTER') {
        const [img, data] = await Promise.all([
            generateImageAssets(fullPrompt, "1:1"),
            generateCharacterProfile(prompt)
        ]);
        setResultImage(img);
        setCharacterData(data);
      } else {
        const img = await generateImageAssets(fullPrompt, mode === 'THUMBNAIL' ? "16:9" : "1:1");
        setResultImage(img);
      }

      setStatus(GenerationStatus.COMPLETED);
    } catch (e) {
      console.error(e);
      setStatus(GenerationStatus.FAILED);
      alert("Falha na geração. Tente novamente.");
    }
  };

  return (
    <div className="flex h-full bg-neon-dark text-white">
      {/* Sidebar Controls */}
      <div className="w-96 border-r border-gray-800 p-6 flex flex-col gap-6 overflow-y-auto bg-[#0e0e14]">
        <div className="flex items-center gap-2 mb-4">
          {mode === 'THUMBNAIL' && <Layout className="text-neon-purple" />}
          {mode === 'IMAGE' && <ImageIcon className="text-neon-purple" />}
          {mode === 'CHARACTER' && <User className="text-neon-purple" />}
          <h2 className="text-xl font-display font-bold">
            {mode === 'THUMBNAIL' && 'CRIADOR DE THUMBNAIL'}
            {mode === 'IMAGE' && 'GERADOR DE IMAGEM'}
            {mode === 'CHARACTER' && 'FORJA DE PERSONAGENS'}
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Descrição</label>
            <textarea 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full h-32 bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-purple outline-none resize-none placeholder-gray-600"
              placeholder={mode === 'THUMBNAIL' ? "Ex: Rosto chocado, segurando dinheiro, seta vermelha, fundo desfocado..." : "Descreva sua visão..."}
            />
          </div>

          {mode === 'THUMBNAIL' && (
            <div className="bg-gray-800/50 p-3 rounded border border-gray-700">
               <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold mb-2">
                 <Type size={12} /> CHECK DE TEXTO VIRAL
               </div>
               <p className="text-xs text-gray-400">A IA sugere automaticamente posicionamento de alto impacto.</p>
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={status === GenerationStatus.GENERATING}
            className={`w-full py-4 rounded-lg font-bold flex justify-center items-center gap-2 text-sm tracking-wider
              ${status === GenerationStatus.GENERATING 
                ? 'bg-gray-700 cursor-not-allowed' 
                : 'bg-gradient-to-r from-neon-purple to-purple-800 hover:shadow-[0_0_20px_rgba(188,19,254,0.4)] transition-all'
              }`}
          >
            {status === GenerationStatus.GENERATING ? 'GERANDO...' : <><Wand2 size={16} /> {getButtonLabel()}</>}
          </button>
        </div>

        {/* Character Specific Stats */}
        {mode === 'CHARACTER' && characterData && (
            <div className="mt-4 p-4 bg-gray-900 rounded border border-gray-800 animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-neon-blue font-display text-sm mb-2">DADOS DE RIGGING (IA)</h3>
                <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-gray-800 pb-1">
                        <span className="text-gray-500">Nome</span>
                        <span>{characterData.name}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-1">
                        <span className="text-gray-500">Personalidade</span>
                        <span>{characterData.personality}</span>
                    </div>
                    <div className="flex justify-between border-b border-gray-800 pb-1">
                        <span className="text-gray-500">Tipo de Voz</span>
                        <span>{characterData.voiceType}</span>
                    </div>
                    <div>
                        <span className="text-gray-500 block mb-1">Poses Assinatura</span>
                        <div className="flex gap-1 flex-wrap">
                            {characterData.signaturePoses?.map((pose: string, i: number) => (
                                <span key={i} className="bg-neon-purple/20 text-neon-purple px-1.5 py-0.5 rounded">{pose}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* Main Canvas */}
      <div className="flex-1 bg-black flex items-center justify-center p-10 relative overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
            backgroundSize: '40px 40px'
        }}></div>

        {status === GenerationStatus.GENERATING ? (
            <div className="text-center animate-pulse">
                <RefreshCw size={48} className="mx-auto text-neon-purple mb-4 animate-spin" />
                <h3 className="text-xl font-display">IA CRIANDO MAGIA...</h3>
                <p className="text-gray-500 mt-2">Processando pixels e geometria</p>
            </div>
        ) : resultImage ? (
            <div className="relative group max-w-full max-h-full">
                <img 
                  src={resultImage} 
                  alt="Generated Result" 
                  className={`rounded-lg shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-gray-800 object-contain ${mode === 'THUMBNAIL' ? 'aspect-video w-[800px]' : 'max-h-[80vh]'}`} 
                />
                
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="bg-black/80 hover:bg-neon-blue hover:text-black text-white p-2 rounded-full backdrop-blur-md transition-all">
                        <Download size={20} />
                    </button>
                    <button className="bg-black/80 hover:bg-neon-purple hover:text-black text-white p-2 rounded-full backdrop-blur-md transition-all">
                        <RefreshCw size={20} />
                    </button>
                </div>

                {mode === 'CHARACTER' && (
                    <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur px-3 py-1 rounded border border-neon-blue text-neon-blue text-xs font-mono">
                        STATUS_RIG: AUTO-MAPEADO
                    </div>
                )}
            </div>
        ) : (
            <div className="text-center text-gray-700">
                <Wand2 size={64} className="mx-auto mb-4 opacity-20" />
                <p className="text-lg">Pronto para Gerar</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default ImageStudio;