import React from 'react';

const Portfolio: React.FC = () => {
  const projects = [
    { id: 1, title: "Lumina Tech", category: "Web Design", img: "https://picsum.photos/id/1/800/600" },
    { id: 2, title: "Aura Brand", category: "Branding", img: "https://picsum.photos/id/119/800/600" },
    { id: 3, title: "Neon Coffee", category: "Packaging", img: "https://picsum.photos/id/42/800/600" },
    { id: 4, title: "Zen Spa", category: "Web Development", img: "https://picsum.photos/id/48/800/600" },
    { id: 5, title: "Flux App", category: "UI/UX", img: "https://picsum.photos/id/60/800/600" },
    { id: 6, title: "Velvet Fashion", category: "Ecommerce", img: "https://picsum.photos/id/20/800/600" },
  ];

  return (
    <section id="portfolio" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 font-serif">엄선된 포트폴리오</h2>
            <p className="text-gray-400">최근 진행한 성공적인 프로젝트들을 소개합니다.</p>
          </div>
          <button className="hidden md:block text-brand-purple hover:text-white transition-colors mt-4 md:mt-0 font-medium">
            전체 보기 →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer">
              <img 
                src={project.img} 
                alt={project.title} 
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-brand-purple text-sm font-medium mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <button className="px-6 py-3 border border-brand-purple text-brand-purple rounded-full hover:bg-brand-purple hover:text-white transition-colors">
             전체 포트폴리오 보기
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;