import React, { useState, useEffect } from 'react';
import { GraduationCap } from 'lucide-react';

const Footer: React.FC = () => {
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [animeIcons, setAnimeIcons] = useState<Array<{id: number, x: number, y: number, icon: string}>>([]);

  const animeCharacters = ['🍥', '🏴‍☠️', '⚔️', '👽', '🎯']; // Naruto, One Piece, Solo Leveling, Ben 10, Roll No. 21

  const handleDevClick = () => {
    setShowEasterEgg(true);
    
    // Add random anime icons
    const newIcons = Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      icon: animeCharacters[Math.floor(Math.random() * animeCharacters.length)]
    }));
    
    setAnimeIcons(prev => [...prev, ...newIcons]);
    
    // Remove icons after animation
    setTimeout(() => {
      setAnimeIcons(prev => prev.filter(icon => !newIcons.some(newIcon => newIcon.id === icon.id)));
    }, 3000);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (Math.random() < 0.1) { // 10% chance on any click
        const newIcon = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY,
          icon: animeCharacters[Math.floor(Math.random() * animeCharacters.length)]
        };
        
        setAnimeIcons(prev => [...prev, newIcon]);
        
        setTimeout(() => {
          setAnimeIcons(prev => prev.filter(icon => icon.id !== newIcon.id));
        }, 2000);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      {/* Floating Anime Icons */}
      {animeIcons.map(icon => (
        <div
          key={icon.id}
          className="fixed pointer-events-none z-50 text-2xl animate-bounce"
          style={{
            left: icon.x,
            top: icon.y,
            animation: 'float 2s ease-out forwards'
          }}
        >
          {icon.icon}
        </div>
      ))}

      <footer className="bg-gray-900 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <GraduationCap className="h-6 w-6 text-blue-400" />
              <span className="font-bold text-lg text-white">College Hub</span>
            </div>
            <div className="flex items-center space-x-4">
              <p className="text-gray-400 text-sm">
                © 2024 College Hub. Made with ❤️ by{' '}
                <button
                  onClick={handleDevClick}
                  className={`font-bold transition-all duration-300 hover:scale-110 ${
                    showEasterEgg 
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 animate-pulse' 
                      : 'text-blue-400 hover:text-blue-300'
                  }`}
                  style={{
                    textShadow: showEasterEgg ? '0 0 10px rgba(168, 85, 247, 0.5)' : 'none'
                  }}
                >
                  Dev
                </button>
                {' '}for students.
              </p>
            </div>
          </div>
          
          {showEasterEgg && (
            <div className="mt-4 text-center">
              <div className="inline-block p-4 bg-gradient-to-r from-purple-900 to-blue-900 rounded-lg border border-purple-500 animate-pulse">
                <p className="text-purple-300 text-sm mb-2">🎉 Easter Egg Activated! 🎉</p>
                <p className="text-xs text-purple-400">
                  Click anywhere for anime surprises! Featuring: Naruto 🍥, One Piece 🏴‍☠️, Solo Leveling ⚔️, Ben 10 👽, Roll No. 21 🎯
                </p>
              </div>
            </div>
          )}
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          50% {
            transform: translateY(-50px) scale(1.2);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100px) scale(0.8);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;