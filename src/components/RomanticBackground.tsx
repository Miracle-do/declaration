import React, { useMemo } from 'react';

export const RomanticBackground: React.FC = () => {
  // Generate random petals / hearts
  const floatingItems = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: `${(i * 4.5 + Math.random() * 5) % 100}%`,
      animationDuration: `${7 + (i % 6) * 2.2}s`,
      animationDelay: `${(i % 7) * 1.1}s`,
      size: 14 + (i % 5) * 6,
      opacity: 0.25 + (i % 4) * 0.15,
      type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'petal' : 'sparkle',
      rotation: Math.floor(Math.random() * 360),
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Deep Velvet & Rose Luxury Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#15050e] via-[#1f0914] to-[#0d0309]" />

      {/* Atmospheric glowing light orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-rose-600/15 blur-[120px]" />
      <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-pink-700/15 blur-[140px]" />
      <div className="absolute -bottom-32 left-1/3 w-[30rem] h-[30rem] rounded-full bg-amber-500/10 blur-[150px]" />

      {/* Subtle star / dust particles overlay */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-screen"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 35%, rgba(255, 255, 255, 0.4) 1px, transparent 1px),
                            radial-gradient(circle at 75% 44%, rgba(254, 205, 211, 0.35) 1px, transparent 1px),
                            radial-gradient(circle at 40% 80%, rgba(253, 224, 71, 0.3) 1px, transparent 1px),
                            radial-gradient(circle at 85% 15%, rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '180px 180px',
        }}
      />

      {/* Floating Petals & Hearts */}
      {floatingItems.map((item) => (
        <div
          key={item.id}
          className="absolute text-rose-400"
          style={{
            left: item.left,
            bottom: '-40px',
            opacity: item.opacity,
            animation: `floatUp ${item.animationDuration} linear infinite`,
            animationDelay: item.animationDelay,
            transform: `rotate(${item.rotation}deg)`,
          }}
        >
          {item.type === 'heart' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor" className="text-rose-500/70 drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {item.type === 'petal' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill="currentColor" className="text-pink-400/60 drop-shadow-[0_0_6px_rgba(251,113,133,0.5)]">
              <path d="M12 2C8 6 4 12 8 18c3 4 8 4 8 0 0-6-4-12-4-16z" />
            </svg>
          )}
          {item.type === 'sparkle' && (
            <svg width={item.size * 0.8} height={item.size * 0.8} viewBox="0 0 24 24" fill="currentColor" className="text-amber-200/80 drop-shadow-[0_0_8px_rgba(253,224,71,0.7)]">
              <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" />
            </svg>
          )}
        </div>
      ))}

      {/* Floating animation keyframes */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 0.8;
          }
          85% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-115vh) rotate(360deg) scale(1.1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};
