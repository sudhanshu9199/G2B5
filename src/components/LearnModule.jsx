import React, { useState, useEffect } from 'react';
import { playClick, playPop, playSprout, playSqueak } from '../utils/audio';

export default function LearnModule() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Slide 2: Way 1 (Tired Robot) State
  const [tiredClicks, setTiredClicks] = useState(0);
  const [isTiredWalking, setIsTiredWalking] = useState(false);
  const [tiredStatus, setTiredStatus] = useState("Click to walk!");
  
  // Slide 2: Way 2 (Loop Robot) State
  const [loopWalking, setLoopWalking] = useState(false);
  const [loopWalkDone, setLoopWalkDone] = useState(false);
  const [loopStatus, setLoopStatus] = useState("Click to Loop!");
  
  // Slide 3: Real Life Loop Triggers
  const [activeRealLife, setActiveRealLife] = useState(null); // 'brush', 'walk', 'dance'
  const [danceStep, setDanceStep] = useState(0);

  // Dance sequence timer
  useEffect(() => {
    let timer;
    if (activeRealLife === 'dance') {
      timer = setInterval(() => {
        setDanceStep((prev) => (prev + 1) % 3); // 3 dance moves: clap, jump, spin
      }, 800);
    } else {
      setDanceStep(0);
    }
    return () => clearInterval(timer);
  }, [activeRealLife]);

  const handleNextSlide = () => {
    playClick();
    setCurrentSlide((prev) => Math.min(prev + 1, 2));
    resetStates();
  };

  const handlePrevSlide = () => {
    playClick();
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
    resetStates();
  };

  const resetStates = () => {
    setTiredClicks(0);
    setIsTiredWalking(false);
    setTiredStatus("Click to walk!");
    setLoopWalking(false);
    setLoopWalkDone(false);
    setLoopStatus("Click to Loop!");
    setActiveRealLife(null);
  };

  // Click-by-click walker (Slide 2 - Way 1)
  const handleTiredWalk = () => {
    if (loopWalking || tiredClicks >= 6) return;
    playPop();
    setIsTiredWalking(true);
    setTimeout(() => setIsTiredWalking(false), 200);

    const nextClicks = tiredClicks + 1;
    setTiredClicks(nextClicks);

    if (nextClicks < 3) {
      setTiredStatus("Keep clicking! 🚶‍♂️");
    } else if (nextClicks < 6) {
      setTiredStatus("Getting tired... gears hot! 🥵");
    } else {
      setTiredStatus("Phew! Finally there! Tired gears! 🤖💦");
      playSqueak();
    }
  };

  // Loop walker (Slide 2 - Way 2)
  const handleLoopWalk = () => {
    if (loopWalking || loopWalkDone) return;
    playSprout();
    setLoopWalking(true);
    setLoopStatus("Spinning gears! ⚡⚙️");
    
    // Animate across in a loop
    setTimeout(() => {
      setLoopWalking(false);
      setLoopWalkDone(true);
      setLoopStatus("Zipped ahead in a loop! 😎✨");
    }, 1500);
  };

  const selectRealLifeLoop = (type) => {
    playClick();
    if (activeRealLife === type) {
      setActiveRealLife(null);
    } else {
      setActiveRealLife(type);
    }
  };

  return (
    <div className="panel-clay animate-pop-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      
      {/* Dynamic Keyframes Injection */}
      <style>{`
        @keyframes scrub {
          0%, 100% { transform: translateX(-8px); }
          50% { transform: translateX(12px); }
        }
        @keyframes swingLeft {
          0% { transform: rotate(-25deg); }
          100% { transform: rotate(25deg); }
        }
        @keyframes swingRight {
          0% { transform: rotate(25deg); }
          100% { transform: rotate(-25deg); }
        }
        @keyframes bodyBob {
          0% { transform: translateY(0px); }
          100% { transform: translateY(-3px); }
        }
      `}</style>
      
      {/* Slide Headers */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <span style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '6px 16px',
          borderRadius: '999px',
          fontWeight: 700,
          color: 'hsl(var(--color-secondary))'
        }}>
          STORY {currentSlide + 1} OF 3
        </span>
        <h2 style={{ margin: 0, fontSize: '1.8rem', color: '#fff' }}>
          {currentSlide === 0 && "👋 Hello Friend!"}
          {currentSlide === 1 && "💡 The Shortcut Trick"}
          {currentSlide === 2 && "🏡 Loops All Around Us!"}
        </h2>
      </div>

      {/* Slide 1: Welcome Slide */}
      {currentSlide === 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '20px' }}>
          {/* Cute Animated Robot SVG */}
          <svg width="180" height="180" viewBox="0 0 100 100" className="animate-float">
            <rect x="25" y="30" width="50" height="40" rx="10" fill="hsl(var(--color-primary))" stroke="#000" strokeWidth="2.5" />
            <circle cx="40" cy="48" r="7" fill="#fff" stroke="#000" strokeWidth="2" />
            <circle cx="40" cy="48" r="3" fill="#000" />
            <circle cx="60" cy="48" r="7" fill="#fff" stroke="#000" strokeWidth="2" />
            <circle cx="60" cy="48" r="3" fill="#000" />
            <path d="M 42 60 Q 50 66 58 60" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="50" y1="30" x2="50" y2="18" stroke="#000" strokeWidth="3" />
            <circle cx="50" cy="15" r="5" fill="hsl(var(--color-warning))" stroke="#000" strokeWidth="2" className="glow-active" />
            <circle cx="33" cy="56" r="3" fill="hsl(var(--color-accent))" opacity="0.6" />
            <circle cx="67" cy="56" r="3" fill="hsl(var(--color-accent))" opacity="0.6" />
          </svg>

          <div style={{ maxWidth: '600px' }}>
            <p style={{ fontSize: '1.5rem', lineHeight: '1.6', margin: '0 0 10px 0' }}>
              Hi! I'm <strong style={{ color: 'hsl(var(--color-secondary))' }}>Loopi</strong>!
            </p>
            <p style={{ fontSize: '1.3rem', lineHeight: '1.6', margin: 0, color: '#d2c9ff' }}>
              Sometimes we do the same thing over and over.
            </p>
            <p style={{ fontSize: '1.3rem', lineHeight: '1.6', margin: '10px 0 0 0', fontWeight: '600', color: 'hsl(var(--color-success))' }}>
              Instead of doing it step-by-step, we use a <strong>LOOP</strong> to make it super fast!
            </p>
          </div>
        </div>
      )}

      {/* Slide 2: Tired Robot (Tired vs Loop) */}
      {currentSlide === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p style={{ fontSize: '1.2rem', textAlign: 'center', margin: 0 }}>
            Let's help Loopi walk <strong>6 steps</strong> across the path! Compare the two ways:
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '20px',
            marginTop: '10px'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '20px'
            }} className="tablet-grid">
              
              {/* Way 1: Manual Clicks */}
              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '20px',
                borderRadius: '20px',
                border: '2px solid rgba(255,255,255,0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '15px'
              }}>
                <h3 style={{ margin: 0, color: 'hsl(var(--color-accent))', fontSize: '1.2rem' }}>Way 1: No Loop 🥵</h3>
                <p style={{ fontSize: '0.95rem', color: '#c3b7f2', margin: 0, textAlign: 'center' }}>
                  Click step 6 times!
                </p>
                
                {/* Canvas */}
                <div style={{
                  width: '100%',
                  height: '70px',
                  backgroundColor: '#070216',
                  borderRadius: '12px',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '2px solid #000'
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: `${10 + (tiredClicks * 11.6)}%`,
                    transition: 'left 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                    transform: isTiredWalking ? 'translateY(-6px)' : 'none'
                  }}>
                    <span style={{ fontSize: '2rem' }}>🤖</span>
                    {tiredClicks >= 5 && <span style={{ position: 'absolute', top: '-15px', right: '-10px' }}>💦</span>}
                  </div>
                  <span style={{ fontSize: '1.8rem', position: 'absolute', right: '10px', bottom: '10px' }}>🚩</span>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
                  <button 
                    className="btn-toy btn-accent" 
                    onClick={handleTiredWalk}
                    disabled={tiredClicks >= 6 || loopWalking}
                    style={{ fontSize: '1rem', padding: '8px 16px' }}
                  >
                    🚶‍♂️ Step {tiredClicks}/6
                  </button>
                  <span style={{ fontSize: '0.9rem', color: '#ffd56b', fontWeight: 600 }}>{tiredStatus}</span>
                </div>
              </div>

              {/* Way 2: Loop */}
              <div style={{
                background: 'rgba(0,0,0,0.3)',
                padding: '20px',
                borderRadius: '20px',
                border: '2px solid rgba(255,255,255,0.05)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '15px'
              }}>
                <h3 style={{ margin: 0, color: 'hsl(var(--color-success))', fontSize: '1.2rem' }}>Way 2: Loop Shortcut 😎</h3>
                <p style={{ fontSize: '0.95rem', color: '#c3b7f2', margin: 0, textAlign: 'center' }}>
                  Wrap inside a loop and click once!
                </p>

                {/* Canvas */}
                <div style={{
                  width: '100%',
                  height: '70px',
                  backgroundColor: '#070216',
                  borderRadius: '12px',
                  position: 'relative',
                  overflow: 'hidden',
                  border: '2px solid #000'
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: loopWalking || loopWalkDone ? '80%' : '10%',
                    transition: loopWalking ? 'left 1.5s linear' : 'left 0.2s',
                  }}>
                    <span style={{ fontSize: '2rem' }}>🤖</span>
                    {loopWalking && <span style={{ position: 'absolute', top: '-15px', left: '0' }} className="animate-float">✨</span>}
                  </div>
                  <span style={{ fontSize: '1.8rem', position: 'absolute', right: '10px', bottom: '10px' }}>🚩</span>
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
                  <button 
                    className="btn-toy btn-success" 
                    onClick={handleLoopWalk}
                    disabled={loopWalking || loopWalkDone}
                    style={{ fontSize: '1rem', padding: '8px 16px' }}
                  >
                    🔁 Repeat 6 times: [Step]
                  </button>
                  <span style={{ fontSize: '0.9rem', color: '#a3ffb4', fontWeight: 600 }}>
                    {loopStatus}
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Slide 3: Loops in Real Life */}
      {currentSlide === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p style={{ fontSize: '1.25rem', textAlign: 'center', margin: 0 }}>
            We use loops in real life every single day! Click one to see it repeat:
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
            marginTop: '10px'
          }}>
            {/* Brushing teeth (Brush aligned directly on teeth) */}
            <div 
              className={`panel-clay hover-grow ${activeRealLife === 'brush' ? 'glow-active' : ''}`}
              onClick={() => selectRealLifeLoop('brush')}
              style={{
                cursor: 'pointer',
                textAlign: 'center',
                padding: '20px',
                borderRadius: '24px',
                border: activeRealLife === 'brush' ? '3px solid hsl(var(--color-primary))' : '3px solid transparent',
                backgroundColor: 'rgba(0,0,0,0.2)'
              }}
            >
              <h3 style={{ margin: '0 0 10px 0', color: 'hsl(var(--color-secondary))' }}>🦷 Brush Teeth</h3>
              <div style={{ height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="100" height="80" viewBox="0 0 100 80">
                  {/* Pink Mouth Outline */}
                  <path d="M 20 40 Q 50 65 80 40 Q 50 48 20 40" fill="#ff7da7" stroke="#000" strokeWidth="2.5" />
                  
                  {/* Shiny White Teeth */}
                  <g fill="#fff" stroke="#000" strokeWidth="1.5">
                    {/* Top Teeth Row */}
                    <rect x="28" y="38" width="7" height="6" rx="1" />
                    <rect x="35" y="38" width="7" height="6" rx="1" />
                    <rect x="42" y="38" width="7" height="6" rx="1" />
                    <rect x="49" y="38" width="7" height="6" rx="1" />
                    <rect x="56" y="38" width="7" height="6" rx="1" />
                    <rect x="63" y="38" width="7" height="6" rx="1" />
                    {/* Bottom Teeth Row */}
                    <rect x="31" y="44" width="7" height="6" rx="1" />
                    <rect x="38" y="44" width="7" height="6" rx="1" />
                    <rect x="45" y="44" width="7" height="6" rx="1" />
                    <rect x="52" y="44" width="7" height="6" rx="1" />
                    <rect x="59" y="44" width="7" height="6" rx="1" />
                  </g>

                  {/* Toothbrush scrubbing directly over the teeth */}
                  <g style={{
                    transformOrigin: '50px 40px',
                    animation: activeRealLife === 'brush' ? 'scrub 0.5s infinite ease-in-out' : 'none',
                  }}>
                    {/* Handle */}
                    <rect x="5" y="38" width="55" height="5" rx="2" fill="hsl(var(--color-secondary))" stroke="#000" strokeWidth="1.5" />
                    {/* Bristle base */}
                    <rect x="52" y="35" width="16" height="4" fill="#ff7da7" stroke="#000" strokeWidth="1.5" />
                    {/* White Bristles overlapping teeth at y=39 */}
                    <rect x="54" y="39" width="12" height="6" fill="#fff" stroke="#000" strokeWidth="1" />
                  </g>
                </svg>
              </div>
              <p style={{ margin: '10px 0 0 0', fontSize: '1rem', color: '#c6baff' }}>
                {activeRealLife === 'brush' ? "🔁 Loop: Left, Right, Left, Right!" : "Click to Brush!"}
              </p>
            </div>

            {/* Walking (Cartoon character leg swing cycle) */}
            <div 
              className={`panel-clay hover-grow ${activeRealLife === 'walk' ? 'glow-active' : ''}`}
              onClick={() => selectRealLifeLoop('walk')}
              style={{
                cursor: 'pointer',
                textAlign: 'center',
                padding: '20px',
                borderRadius: '24px',
                border: activeRealLife === 'walk' ? '3px solid hsl(var(--color-primary))' : '3px solid transparent',
                backgroundColor: 'rgba(0,0,0,0.2)'
              }}
            >
              <h3 style={{ margin: '0 0 10px 0', color: 'hsl(var(--color-warning))' }}>🚶‍♂️ Walking</h3>
              <div style={{ height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <svg width="120" height="85" viewBox="0 0 120 85">
                  {/* Path Floor */}
                  <line x1="20" y1="75" x2="100" y2="75" stroke="#fff" strokeWidth="2.5" strokeDasharray="4,4" opacity="0.3" />

                  {/* Left Leg swinging from pivot */}
                  <g style={{
                    transformOrigin: '54px 50px',
                    animation: activeRealLife === 'walk' ? 'swingLeft 0.8s infinite alternate ease-in-out' : 'none'
                  }}>
                    <line x1="54" y1="50" x2="54" y2="72" stroke="hsl(var(--color-secondary))" strokeWidth="4" strokeLinecap="round" />
                    <ellipse cx="54" cy="72" rx="7" ry="4" fill="#000" />
                  </g>

                  {/* Right Leg swinging from pivot */}
                  <g style={{
                    transformOrigin: '66px 50px',
                    animation: activeRealLife === 'walk' ? 'swingRight 0.8s infinite alternate ease-in-out' : 'none'
                  }}>
                    <line x1="66" y1="50" x2="66" y2="72" stroke="hsl(var(--color-accent))" strokeWidth="4" strokeLinecap="round" />
                    <ellipse cx="66" cy="72" rx="7" ry="4" fill="#000" />
                  </g>

                  {/* Torso & Head Bobbing up-down */}
                  <g style={{
                    animation: activeRealLife === 'walk' ? 'bodyBob 0.4s infinite alternate ease-in-out' : 'none'
                  }}>
                    {/* Head */}
                    <circle cx="60" cy="22" r="7" fill="hsl(var(--color-warning))" stroke="#000" strokeWidth="1.5" />
                    {/* Torso Body */}
                    <rect x="48" y="29" width="24" height="21" rx="5" fill="hsl(var(--color-primary))" stroke="#000" strokeWidth="2" />
                    {/* Eye Screen */}
                    <rect x="52" y="33" width="16" height="5" rx="1" fill="#fff" />
                    <circle cx="56" cy="35" r="1.5" fill="#000" />
                    <circle cx="64" cy="35" r="1.5" fill="#000" />
                  </g>
                </svg>
              </div>
              <p style={{ margin: '10px 0 0 0', fontSize: '1rem', color: '#c6baff' }}>
                {activeRealLife === 'walk' ? "🔁 Loop: Left Leg, Right Leg!" : "Click to Walk!"}
              </p>
            </div>

            {/* Dance party */}
            <div 
              className={`panel-clay hover-grow ${activeRealLife === 'dance' ? 'glow-active' : ''}`}
              onClick={() => selectRealLifeLoop('dance')}
              style={{
                cursor: 'pointer',
                textAlign: 'center',
                padding: '20px',
                borderRadius: '24px',
                border: activeRealLife === 'dance' ? '3px solid hsl(var(--color-primary))' : '3px solid transparent',
                backgroundColor: 'rgba(0,0,0,0.2)'
              }}
            >
              <h3 style={{ margin: '0 0 10px 0', color: 'hsl(var(--color-success))' }}>🍕 Loopi Dance</h3>
              <div style={{ height: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ fontSize: '3rem', position: 'relative' }}>
                  {activeRealLife !== 'dance' && "🤖"}
                  {activeRealLife === 'dance' && (
                    <>
                      {danceStep === 0 && "👏"}
                      {danceStep === 1 && <span style={{ display: 'inline-block', transform: 'scale(1.2) translateY(-10px)' }}>🦘</span>}
                      {danceStep === 2 && <span style={{ display: 'inline-block', transform: 'rotate(180deg)' }}>🙃</span>}
                    </>
                  )}
                </div>
              </div>
              <p style={{ margin: '10px 0 0 0', fontSize: '1rem', color: '#c6baff' }}>
                {activeRealLife === 'dance' 
                  ? `🔁 Loop: ${danceStep === 0 ? 'CLAP!' : danceStep === 1 ? 'JUMP!' : 'SPIN!'}` 
                  : "Click to Dance!"}
              </p>
            </div>

          </div>
        </div>
      )}

      {/* Navigation Controls */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '35px',
        borderTop: '2px solid rgba(255,255,255,0.08)',
        paddingTop: '25px'
      }}>
        <button 
          className="btn-toy btn-secondary" 
          onClick={handlePrevSlide}
          disabled={currentSlide === 0}
          style={{ visibility: currentSlide === 0 ? 'hidden' : 'visible' }}
        >
          ⬅️ Back
        </button>

        <span style={{ fontSize: '1rem', color: '#c3b7f2' }}>
          Loop concept is simple: <strong>repeating actions</strong>.
        </span>

        {currentSlide < 2 ? (
          <button 
            className="btn-toy btn-primary" 
            onClick={handleNextSlide}
          >
            Next ➡️
          </button>
        ) : (
          <div style={{ width: '110px' }} />
        )}
      </div>

    </div>
  );
}
