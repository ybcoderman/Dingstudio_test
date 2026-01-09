import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from 'lucide-react';
import { SiteConfig } from '../types';

interface ContactProps {
  config: SiteConfig;
}

const Contact: React.FC<ContactProps> = ({ config }) => {
  return (
    <section id="contact" className="py-24 bg-black relative">
       {/* Background glow */}
       <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-purple/10 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-neutral-900/50 backdrop-blur-lg border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6 font-serif">함께 일해볼까요?</h2>
              <p className="text-gray-400 mb-8">
                새로운 프로젝트에 대해 이야기 나누는 것을 환영합니다. 
                아래 양식을 작성하시거나 직접 연락주세요.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center text-gray-300 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 group-hover:bg-brand-purple group-hover:text-white transition-colors">
                    <Mail size={18} />
                  </div>
                  <span>{config.contactEmail}</span>
                </div>
                <div className="flex items-center text-gray-300 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 group-hover:bg-brand-purple group-hover:text-white transition-colors">
                    <Phone size={18} />
                  </div>
                  <span>{config.contactPhone}</span>
                </div>
                <div className="flex items-center text-gray-300 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mr-4 group-hover:bg-brand-purple group-hover:text-white transition-colors">
                    <MapPin size={18} />
                  </div>
                  <span>서울시 강남구 테헤란로 123, 딩스튜디오</span>
                </div>
              </div>

              <div className="mt-10 flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-brand-purple hover:border-brand-purple hover:text-white transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-brand-purple hover:border-brand-purple hover:text-white transition-all">
                  <Linkedin size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-gray-400 hover:bg-brand-purple hover:border-brand-purple hover:text-white transition-all">
                  <Twitter size={18} />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-gray-500 text-sm mb-2">이름</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple focus:outline-none transition-colors" placeholder="홍길동" />
              </div>
              <div>
                <label className="block text-gray-500 text-sm mb-2">이메일</label>
                <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple focus:outline-none transition-colors" placeholder="hello@example.com" />
              </div>
              <div>
                <label className="block text-gray-500 text-sm mb-2">메시지</label>
                <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple focus:outline-none transition-colors resize-none" placeholder="프로젝트에 대해 설명해주세요..."></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-brand-purple to-blue-600 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-brand-purple/25 transition-all transform hover:-translate-y-1">
                메시지 보내기
              </button>
            </form>

          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="text-center text-gray-600 text-sm py-8 mt-12 border-t border-white/5">
        &copy; {new Date().getFullYear()} Ding Studio. All rights reserved.
      </div>
    </section>
  );
};

export default Contact;