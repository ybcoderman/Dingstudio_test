import React from 'react';
import { PenTool, Monitor, Layout, Search } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <PenTool size={40} className="text-brand-purple" />,
      title: "브랜드 아이덴티티",
      desc: "단순한 로고가 아닌, 브랜드의 철학과 가치를 담은 시각적 정체성을 구축합니다."
    },
    {
      icon: <Monitor size={40} className="text-blue-500" />,
      title: "웹사이트 개발",
      desc: "최신 기술 스택을 활용하여 빠르고 안정적이며 반응형인 웹사이트를 제작합니다."
    },
    {
      icon: <Layout size={40} className="text-pink-500" />,
      title: "UI/UX 디자인",
      desc: "사용자 경험을 최우선으로 고려한 직관적이고 아름다운 인터페이스를 설계합니다."
    },
    {
      icon: <Search size={40} className="text-green-500" />,
      title: "SEO 최적화",
      desc: "검색 엔진 최적화를 통해 잠재 고객이 귀하의 비즈니스를 쉽게 찾을 수 있도록 돕습니다."
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-surface relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-purple/5 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">우리가 하는 일</h2>
          <div className="w-16 h-1 bg-brand-purple mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400">최고의 결과물을 위해 각 분야의 전문가들이 함께합니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white/5 backdrop-blur-sm border border-white/5 rounded-2xl hover:border-brand-purple/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-full w-fit group-hover:bg-brand-purple/20 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;