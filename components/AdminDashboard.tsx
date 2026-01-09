import React, { useState } from 'react';
import { BlogPost, SiteConfig, AdminContextType } from '../types';
import { Plus, Trash2, Edit2, Save, LogOut, Layout, FileText } from 'lucide-react';

interface AdminDashboardProps {
  context: AdminContextType;
  onExit: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ context, onExit }) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'settings'>('posts');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<BlogPost>>({});
  
  // Settings State
  const [configForm, setConfigForm] = useState<SiteConfig>(context.config);

  const handleEditClick = (post: BlogPost) => {
    setIsEditing(post.id);
    setEditForm(post);
  };

  const handleCancelEdit = () => {
    setIsEditing(null);
    setEditForm({});
  };

  const handleSavePost = () => {
    if (isEditing && editForm.title && editForm.content) {
       // It's an update
       context.updatePost(editForm as BlogPost);
       setIsEditing(null);
       setEditForm({});
    } else if (isEditing === 'new' && editForm.title && editForm.content) {
        // It's a new post
        context.addPost({
            title: editForm.title!,
            content: editForm.content!,
            excerpt: editForm.excerpt || editForm.content!.substring(0, 100) + '...',
            imageUrl: editForm.imageUrl || 'https://picsum.photos/800/600'
        });
        setIsEditing(null);
        setEditForm({});
    }
  };

  const handleCreateNew = () => {
    setIsEditing('new');
    setEditForm({
        title: '',
        excerpt: '',
        content: '',
        imageUrl: ''
    });
  };

  const handleConfigSave = () => {
    context.updateConfig(configForm);
    alert('설정이 저장되었습니다.');
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 flex">
      {/* Sidebar */}
      <div className="w-64 bg-neutral-900 border-r border-white/5 flex flex-col hidden md:flex">
        <div className="p-6 border-b border-white/5">
            <h2 className="text-xl font-bold text-white">DING <span className="text-brand-purple">ADMIN</span></h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
            <button 
                onClick={() => setActiveTab('posts')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'posts' ? 'bg-brand-purple text-white' : 'hover:bg-white/5 text-gray-400'}`}
            >
                <FileText size={18} />
                <span>게시글 관리</span>
            </button>
            <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-brand-purple text-white' : 'hover:bg-white/5 text-gray-400'}`}
            >
                <Layout size={18} />
                <span>사이트 설정</span>
            </button>
        </nav>
        <div className="p-4 border-t border-white/5">
            <button 
                onClick={context.logout} 
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 border border-red-500/30 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors"
            >
                <LogOut size={16} />
                <span>로그아웃</span>
            </button>
            <button 
                onClick={onExit}
                className="w-full mt-2 text-center text-sm text-gray-500 hover:text-white"
            >
                사이트로 돌아가기
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
         {/* Mobile Header */}
         <div className="md:hidden bg-neutral-900 p-4 flex justify-between items-center border-b border-white/5">
             <span className="font-bold">ADMIN</span>
             <button onClick={onExit} className="text-sm text-gray-400">Exit</button>
         </div>

         <div className="p-8 max-w-5xl mx-auto">
            {activeTab === 'posts' && (
                <div>
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-2xl font-bold text-white">블로그 포스트 ({context.posts.length})</h1>
                        <button 
                            onClick={handleCreateNew}
                            className="bg-brand-purple hover:bg-brand-purpleGlow text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                        >
                            <Plus size={18} />
                            <span>새 글 작성</span>
                        </button>
                    </div>

                    {isEditing && (
                        <div className="bg-neutral-900 border border-brand-purple/50 rounded-xl p-6 mb-8 animate-pulse-slow">
                            <h3 className="text-lg font-bold text-white mb-4">{isEditing === 'new' ? '새 글 작성' : '글 수정'}</h3>
                            <div className="space-y-4">
                                <input 
                                    type="text" 
                                    placeholder="제목"
                                    value={editForm.title || ''}
                                    onChange={e => setEditForm({...editForm, title: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-purple outline-none"
                                />
                                <input 
                                    type="text" 
                                    placeholder="이미지 URL (예: https://picsum.photos/800/600)"
                                    value={editForm.imageUrl || ''}
                                    onChange={e => setEditForm({...editForm, imageUrl: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-purple outline-none"
                                />
                                <textarea 
                                    placeholder="요약 (Excerpt)"
                                    value={editForm.excerpt || ''}
                                    onChange={e => setEditForm({...editForm, excerpt: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-purple outline-none h-20"
                                />
                                <textarea 
                                    placeholder="내용"
                                    value={editForm.content || ''}
                                    onChange={e => setEditForm({...editForm, content: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-2 text-white focus:border-brand-purple outline-none h-40"
                                />
                                <div className="flex justify-end space-x-3">
                                    <button onClick={handleCancelEdit} className="px-4 py-2 text-gray-400 hover:text-white">취소</button>
                                    <button onClick={handleSavePost} className="px-6 py-2 bg-brand-purple text-white rounded-lg hover:bg-brand-purpleGlow">저장</button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="space-y-4">
                        {context.posts.map(post => (
                            <div key={post.id} className="bg-neutral-900 border border-white/5 rounded-xl p-4 flex justify-between items-center group hover:border-white/20 transition-all">
                                <div>
                                    <h4 className="font-bold text-white">{post.title}</h4>
                                    <p className="text-sm text-gray-500">{post.date}</p>
                                </div>
                                <div className="flex space-x-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleEditClick(post)} className="p-2 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors">
                                        <Edit2 size={18} />
                                    </button>
                                    <button onClick={() => context.deletePost(post.id)} className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'settings' && (
                <div>
                    <h1 className="text-2xl font-bold text-white mb-8">사이트 설정</h1>
                    <div className="bg-neutral-900 border border-white/5 rounded-xl p-6 space-y-6">
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">메인 타이틀 (Hero Title)</label>
                            <input 
                                type="text"
                                value={configForm.heroTitle}
                                onChange={e => setConfigForm({...configForm, heroTitle: e.target.value})}
                                className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-gray-400 mb-2">서브 타이틀 (Hero Subtitle)</label>
                            <textarea 
                                value={configForm.heroSubtitle}
                                onChange={e => setConfigForm({...configForm, heroSubtitle: e.target.value})}
                                className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple outline-none h-24"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">연락처 이메일</label>
                                <input 
                                    type="text"
                                    value={configForm.contactEmail}
                                    onChange={e => setConfigForm({...configForm, contactEmail: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-400 mb-2">연락처 전화번호</label>
                                <input 
                                    type="text"
                                    value={configForm.contactPhone}
                                    onChange={e => setConfigForm({...configForm, contactPhone: e.target.value})}
                                    className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-brand-purple outline-none"
                                />
                            </div>
                        </div>
                        
                        <div className="pt-4 border-t border-white/5 flex justify-end">
                             <button 
                                onClick={handleConfigSave}
                                className="flex items-center space-x-2 bg-brand-purple hover:bg-brand-purpleGlow text-white px-6 py-3 rounded-lg font-bold transition-colors"
                             >
                                <Save size={18} />
                                <span>설정 저장</span>
                             </button>
                        </div>
                    </div>
                </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default AdminDashboard;