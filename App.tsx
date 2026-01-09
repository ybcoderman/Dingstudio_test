import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import { useStore } from './hooks/useStore';
import { ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const store = useStore();

  // Handle hash changes for simple routing if needed, though we use state primarily
  useEffect(() => {
    const handleHash = () => {
        if (window.location.hash === '#admin') {
            setView('ADMIN');
        } else if (!window.location.hash || window.location.hash === '#home') {
            setView('HOME');
        }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash(); // init
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleNavigate = (newView: ViewState) => {
      setView(newView);
      if (newView === 'ADMIN') {
          window.location.hash = 'admin';
      } else {
          window.location.hash = 'home';
      }
  };

  if (view === 'ADMIN') {
      if (!store.isAuthenticated) {
          return (
              <>
                 <button 
                    onClick={() => handleNavigate('HOME')}
                    className="fixed top-4 right-4 text-gray-400 hover:text-white z-50"
                 >
                    HOME
                 </button>
                 <AdminLogin onLogin={store.login} />
              </>
          );
      }
      return <AdminDashboard context={store} onExit={() => handleNavigate('HOME')} />;
  }

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-brand-purple selection:text-white">
      <Navbar onNavigate={handleNavigate} currentView={view} />
      <main>
        <Hero title={store.config.heroTitle} subtitle={store.config.heroSubtitle} />
        <Services />
        <Portfolio />
        <Blog posts={store.posts} />
        <Contact config={store.config} />
      </main>
    </div>
  );
};

export default App;