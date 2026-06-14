import React, { useState } from 'react';
import { toggleMute, getMuteState, playClick } from './utils/audio';
import LearnModule from './components/LearnModule';
import PracticeModule from './components/PracticeModule';
import CodeModule from './components/CodeModule';
import CreateModule from './components/CreateModule';

export default function App() {
  const [activeTab, setActiveTab] = useState('learn'); // 'learn', 'practice', 'code', 'create'
  const [muted, setMuted] = useState(getMuteState());
  const [stars, setStars] = useState(() => {
    // Generate random background stars once
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5
    }));
  });

  const handleTabChange = (tab) => {
    playClick();
    setActiveTab(tab);
  };

  const handleToggleSound = () => {
    const nextMute = toggleMute();
    setMuted(nextMute);
    if (!nextMute) {
      playClick();
    }
  };

  // Dynamic dialogue text for the Loopi sidebar guide
  const getLoopiDialogue = () => {
    switch (activeTab) {
      case 'learn':
        return "Hey there, classmate! Click the cards to discover my repeat secrets! Loops make hard work easy-peasy! 🚀";
      case 'practice':
        return "Find the secret repeating pattern! Can you drag or tap the shapes to complete the line? Let's grow a garden! 🌸";
      case 'code':
        return "Coding time! Put instruction cards inside my repeat loop block. Change the counter and press RUN to start printing! 🤖";
      case 'create':
        return "Welcome to the Creative Lab! Make your own loops with shapes, flowers, and singing animals. Tap them to make loop songs! 🐶🐸";
      default:
        return "Welcome to Loop-O-Land!";
    }
  };

  // Helper to draw Loopi's face expression depending on the active tab
  const renderLoopiFace = () => {
    switch (activeTab) {
      case 'learn':
        return (
          <>
            {/* Happy eyes */}
            <circle cx="38" cy="45" r="7" fill="#fff" stroke="#000" strokeWidth="2" />
            <circle cx="38" cy="45" r="3" fill="#000" />
            <circle cx="62" cy="45" r="7" fill="#fff" stroke="#000" strokeWidth="2" />
            <circle cx="62" cy="45" r="3" fill="#000" />
            {/* Winking smile */}
            <path d="M 40 58 Q 50 64 60 58" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'practice':
        return (
          <>
            {/* Curious wide eyes */}
            <circle cx="38" cy="45" r="8" fill="#fff" stroke="#000" strokeWidth="2" />
            <circle cx="38" cy="43" r="3.5" fill="#000" />
            <circle cx="62" cy="45" r="8" fill="#fff" stroke="#000" strokeWidth="2" />
            <circle cx="62" cy="43" r="3.5" fill="#000" />
            {/* Smiling curve */}
            <path d="M 42 58 Q 50 65 58 58" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );
      case 'code':
        return (
          <>
            {/* Cool glasses / tech screens */}
            <rect x="28" y="38" width="20" height="14" rx="4" fill="hsl(195, 90%, 55%)" stroke="#000" strokeWidth="2" />
            <rect x="52" y="38" width="20" height="14" rx="4" fill="hsl(195, 90%, 55%)" stroke="#000" strokeWidth="2" />
            <line x1="48" y1="45" x2="52" y2="45" stroke="#000" strokeWidth="2.5" />
            {/* Confident smile */}
            <path d="M 44 60 Q 50 63 56 60" fill="none" stroke="#000" strokeWidth="2.5" />
          </>
        );
      case 'create':
        return (
          <>
            {/* Sparkle eyes */}
            <text x="31" y="49" fontSize="14" fontWeight="bold">✨</text>
            <text x="55" y="49" fontSize="14" fontWeight="bold">✨</text>
            {/* Excited open mouth */}
            <circle cx="50" cy="58" r="5" fill="#000" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Decorative Starry Background */}
      <div className="stars-bg">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              top: `${star.y}%`,
              left: `${star.x}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animation: `float-slow ${star.delay + 4}s infinite ease-in-out`
            }}
          />
        ))}
      </div>

      {/* Main Container Layer */}
      <div className="app-container">
        
        {/* SIDEBAR: Loopi Guide Dashboard */}
        <aside className="panel-clay animate-float" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          zIndex: 10,
          border: '3px solid rgba(255, 255, 255, 0.08)'
        }}>
          {/* Mascot SVG */}
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg width="100%" height="100%" viewBox="0 0 100 100">
              {/* Ears / Side antennas */}
              <rect x="15" y="42" width="10" height="16" rx="3" fill="#ffbaf0" stroke="#000" strokeWidth="2" />
              <rect x="75" y="42" width="10" height="16" rx="3" fill="#ffbaf0" stroke="#000" strokeWidth="2" />
              {/* Robot Face Box */}
              <rect x="22" y="24" width="56" height="52" rx="14" fill="hsl(var(--color-primary))" stroke="#000" strokeWidth="3" />
              
              {/* Dynamic Face Expressions */}
              {renderLoopiFace()}
              
              {/* Little top light */}
              <line x1="50" y1="24" x2="50" y2="12" stroke="#000" strokeWidth="3" />
              <circle cx="50" cy="10" r="4.5" fill="hsl(var(--color-warning))" stroke="#000" strokeWidth="2" />
            </svg>
          </div>

          {/* Dialogue Message box */}
          <div style={{
            backgroundColor: '#0c0422',
            border: '2px solid rgba(255,255,255,0.06)',
            borderRadius: '20px',
            padding: '16px',
            textAlign: 'center',
            boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.5)'
          }}>
            <h3 style={{ margin: '0 0 6px 0', color: 'hsl(var(--color-warning))', fontSize: '1.1rem' }}>
              Loopi says:
            </h3>
            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.4', color: '#eae5ff' }}>
              {getLoopiDialogue()}
            </p>
          </div>

          {/* School Grade badge info */}
          <div style={{
            marginTop: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            width: '100%',
            alignItems: 'center'
          }}>
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              padding: '6px 14px',
              borderRadius: '999px',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'hsl(var(--color-secondary))',
              border: '1px solid rgba(255,255,255,0.05)'
            }}>
              🏫 GRADE 2 COMPUTER SCIENCE
            </div>
            
            <div style={{ fontSize: '0.8rem', color: '#8d7ef2' }}>
              Chapter: <strong>Loop a Loop</strong>
            </div>
          </div>
        </aside>

        {/* MAIN GAME PANEL: Core Navigation & App Area */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '20px', zIndex: 10 }}>
          
          {/* Header Bar: Nav Tabs & Sound toggler */}
          <header className="panel-clay" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 24px',
            borderRadius: '24px',
            border: '3px solid rgba(255,255,255,0.08)',
            flexWrap: 'wrap',
            gap: '15px'
          }}>
            {/* Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '2.2rem' }}>🔁</span>
              <h1 style={{
                margin: 0,
                fontSize: '1.8rem',
                fontWeight: 900,
                background: 'linear-gradient(45deg, #ffbaf0, #00c8ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.5px'
              }}>
                LOOP-O-LAND
              </h1>
            </div>

            {/* Navigation Tabs */}
            <nav style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                className={`btn-toy ${activeTab === 'learn' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '1rem', padding: '10px 18px', textTransform: 'capitalize' }}
                onClick={() => handleTabChange('learn')}
              >
                🚀 Learn
              </button>
              <button
                className={`btn-toy ${activeTab === 'practice' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '1rem', padding: '10px 18px', textTransform: 'capitalize' }}
                onClick={() => handleTabChange('practice')}
              >
                🌸 Playground
              </button>
              <button
                className={`btn-toy ${activeTab === 'code' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '1rem', padding: '10px 18px', textTransform: 'capitalize' }}
                onClick={() => handleTabChange('code')}
              >
                🤖 Loop Machine
              </button>
              <button
                className={`btn-toy ${activeTab === 'create' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '1rem', padding: '10px 18px', textTransform: 'capitalize' }}
                onClick={() => handleTabChange('create')}
              >
                🎨 Sandbox
              </button>
            </nav>

            {/* Audio Toggle */}
            <button
              onClick={handleToggleSound}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1.6rem',
                padding: '6px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.06)',
                border: '1.5px solid rgba(255,255,255,0.1)',
                width: '45px',
                height: '45px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              className="hover-grow"
              title={muted ? "Unmute Sounds" : "Mute Sounds"}
            >
              {muted ? "🔇" : "🔊"}
            </button>

          </header>

          {/* ACTIVE CONTAINER VIEW */}
          <section>
            {activeTab === 'learn' && <LearnModule />}
            {activeTab === 'practice' && <PracticeModule />}
            {activeTab === 'code' && <CodeModule />}
            {activeTab === 'create' && <CreateModule />}
          </section>

        </main>

      </div>
    </>
  );
}
