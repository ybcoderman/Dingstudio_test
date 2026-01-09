import React from 'react';
import { BlogPost } from '../types';
import { Calendar, ArrowRight } from 'lucide-react';

interface BlogProps {
  posts: BlogPost[];
}

const Blog: React.FC<BlogProps> = ({ posts }) => {
  return (
    <section id="blog" className="py-24 bg-neutral-900 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-serif">인사이트</h2>
          <p className="text-gray-400">디자인 트렌드와 기술에 대한 우리의 생각</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="bg-black border border-white/10 rounded-xl overflow-hidden hover:border-brand-purple/50 transition-colors flex flex-col h-full">
              {post.imageUrl && (
                <div className="h-48 overflow-hidden">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                </div>
              )}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Calendar size={14} className="mr-2" />
                  {post.date}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 hover:text-brand-purple transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                <a href="#" className="inline-flex items-center text-brand-purple text-sm font-semibold hover:text-white transition-colors mt-auto">
                  더 읽어보기 <ArrowRight size={14} className="ml-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;