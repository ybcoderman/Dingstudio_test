import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate mouse position relative to center of screen (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-black">
      
      {/* Interactive Background Image Layer */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-[-10%] opacity-40 transition-transform duration-100 ease-out will-change-transform"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1509564324749-4343164a2789?q=80&w=2400&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px) scale(1.1)`,
            filter: 'grayscale(100%) contrast(1.2) brightness(0.8)', // Make it smoky white/gray to pick up the purple light
            mixBlendMode: 'screen' 
          }}
        ></div>
        {/* Color Tint Overlay for the image */}
        <div className="absolute inset-0 bg-brand-purple/10 mix-blend-overlay"></div>
      </div>

      {/* Ambient Glows (Behind Text, On top of Image) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/30 rounded-full blur-[120px] animate-pulse-slow transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)` }}
        ></div>
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-[120px] transition-transform duration-700 ease-out"
          style={{ transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)` }}
        ></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight font-serif tracking-tight drop-shadow-2xl">
          {title.split(' ').map((word, i) => (
             <span key={i} className={i === 1 ? "text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-fuchsia-500 relative inline-block" : "relative inline-block"}>
               {word} 
               {' '}
             </span>
          ))}
        </h1>
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light drop-shadow-lg">
          {subtitle}
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <a href="#contact" className="group relative px-8 py-4 bg-brand-purple/90 backdrop-blur-sm text-white font-semibold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(138,43,226,0.6)] border border-brand-purple/50">
            <span className="relative z-10 flex items-center gap-2">
              프로젝트 시작하기 <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
          <a href="#portfolio" className="px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors backdrop-blur-sm">
            포트폴리오 보기
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-gray-500 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;