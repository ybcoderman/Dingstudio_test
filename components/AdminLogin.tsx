import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface AdminLoginProps {
  onLogin: (password: string) => boolean;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onLogin(password)) {
      setError('');
    } else {
      setError('비밀번호가 올바르지 않습니다.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="max-w-md w-full bg-neutral-900 border border-white/10 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-purple">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white">관리자 로그인</h2>
          <p className="text-gray-400 mt-2">Ding Studio 관리 시스템</p>
          <p className="text-xs text-gray-600 mt-2">(Hint: password is 'admin')</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white text-center tracking-widest focus:border-brand-purple focus:outline-none transition-colors placeholder:tracking-normal"
              placeholder="비밀번호 입력"
            />
            {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full bg-brand-purple hover:bg-brand-purpleGlow text-white font-bold py-3 rounded-lg transition-colors"
          >
            로그인
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;