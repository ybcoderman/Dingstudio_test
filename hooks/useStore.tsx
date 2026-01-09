import { useState, useEffect, useCallback } from 'react';
import { BlogPost, SiteConfig, AdminContextType } from '../types';
import { DEFAULT_POSTS, DEFAULT_CONFIG, STORAGE_KEYS, ADMIN_PASSWORD } from '../constants';

export const useStore = (): AdminContextType => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);

  // Initialize data from LocalStorage
  useEffect(() => {
    // Auth Check
    const storedAuth = localStorage.getItem(STORAGE_KEYS.AUTH);
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }

    // Posts
    const storedPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    } else {
      setPosts(DEFAULT_POSTS);
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(DEFAULT_POSTS));
    }

    // Config
    const storedConfig = localStorage.getItem(STORAGE_KEYS.CONFIG);
    if (storedConfig) {
      setConfig(JSON.parse(storedConfig));
    } else {
      setConfig(DEFAULT_CONFIG);
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(DEFAULT_CONFIG));
    }
  }, []);

  const login = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  };

  const addPost = useCallback((newPostData: Omit<BlogPost, 'id' | 'date'>) => {
    const newPost: BlogPost = {
      ...newPostData,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0]
    };
    setPosts(prev => {
      const updated = [newPost, ...prev];
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deletePost = useCallback((id: string) => {
    setPosts(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updatePost = useCallback((updatedPost: BlogPost) => {
    setPosts(prev => {
      const updated = prev.map(p => p.id === updatedPost.id ? updatedPost : p);
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateConfig = useCallback((newConfig: SiteConfig) => {
    setConfig(newConfig);
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(newConfig));
  }, []);

  return {
    isAuthenticated,
    login,
    logout,
    posts,
    addPost,
    deletePost,
    updatePost,
    config,
    updateConfig
  };
};