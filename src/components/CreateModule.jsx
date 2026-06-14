import React, { useState } from 'react';
import { 
  playClick, 
  playPop, 
  playSuccess, 
  playSprout, 
  playSqueak, 
  playRumble,
  playBark,
  playMeow,
  playCroak 
} from '../utils/audio';

const CREATIVE_ITEMS = {
  redCircle: {
    label: 'Red Circle',
    sound: 'pop',
    render: (active) => (
      <g style={{ 
        transformOrigin: '20px 20px', 
        animation: active ? 'squishSquare 0.4s infinite alternate ease-in-out' : 'floatSmall 3s infinite ease-in-out' 
      }}>
        <circle cx="20" cy="20" r="15" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2.5" />
        <circle cx="15" cy="15" r="4.5" fill="#fff" opacity="0.4" />
        <path d="M 9 24 A 14 14 0 0 0 31 24" fill="none" stroke="#000" strokeWidth="1" opacity="0.15" />
      </g>
    )
  },
  blueCircle: {
    label: 'Blue Circle',
    sound: 'pop',
    render: (active) => (
      <g style={{ 
        transformOrigin: '20px 20px', 
        animation: active ? 'squishSquare 0.4s infinite alternate ease-in-out' : 'floatSmall 3s infinite ease-in-out' 
      }}>
        <circle cx="20" cy="20" r="15" fill="hsl(195, 90%, 55%)" stroke="#000" strokeWidth="2.5" />
        <circle cx="15" cy="15" r="4.5" fill="#fff" opacity="0.4" />
        <path d="M 9 24 A 14 14 0 0 0 31 24" fill="none" stroke="#000" strokeWidth="1" opacity="0.15" />
      </g>
    )
  },
  greenSquare: {
    label: 'Jelly Square',
    sound: 'click',
    render: (active) => (
      <g style={{ 
        transformOrigin: '20px 20px', 
        animation: active ? 'squishSquare 0.3s infinite alternate ease-in-out' : 'squishSquare 2s infinite ease-in-out' 
      }}>
        <rect x="5" y="5" width="30" height="30" rx="6" fill="hsl(145, 80%, 50%)" stroke="#000" strokeWidth="2.5" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" fill="#fff" opacity="0.3" />
        {/* Smiling Face */}
        <circle cx="14" cy="18" r="2" fill="#000" />
        <circle cx="26" cy="18" r="2" fill="#000" />
        <path d="M 17 24 Q 20 27 23 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      </g>
    )
  },
  yellowTriangle: {
    label: 'Star Triangle',
    sound: 'click',
    render: (active) => (
      <g style={{ 
        transformOrigin: '20px 20px', 
        animation: active ? 'floatSmall 0.3s infinite alternate ease-in-out' : 'floatSmall 4s infinite ease-in-out' 
      }}>
        <polygon points="20,4 37,34 3,34" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2.5" />
        {/* Smiling Face */}
        <circle cx="15" cy="22" r="2" fill="#000" />
        <circle cx="25" cy="22" r="2" fill="#000" />
        <path d="M 17 27 Q 20 29 23 27" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    )
  },
  redFlower: {
    label: 'Swaying Flower',
    sound: 'sprout',
    render: (active) => (
      <g style={{ 
        transformOrigin: '20px 38px', 
        animation: 'swayFlower 3s infinite ease-in-out' 
      }}>
        <path d="M 20 22 L 20 38" stroke="#4caf50" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 20 30 Q 12 28 15 24 Q 20 27 20 30" fill="#4caf50" stroke="#000" strokeWidth="1.2" />
        
        {/* Petals */}
        <circle cx="12" cy="20" r="5.5" fill="hsl(335, 95%, 60%)" stroke="#000" strokeWidth="1.5" />
        <circle cx="28" cy="20" r="5.5" fill="hsl(335, 95%, 60%)" stroke="#000" strokeWidth="1.5" />
        <circle cx="20" cy="12" r="5.5" fill="hsl(335, 95%, 60%)" stroke="#000" strokeWidth="1.5" />
        <circle cx="20" cy="28" r="5.5" fill="hsl(335, 95%, 60%)" stroke="#000" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="4.5" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="1.5" />
      </g>
    )
  },
  dog: {
    label: 'Puppy Dog',
    sound: 'bark',
    render: (active) => (
      <g style={{ transformOrigin: '20px 20px' }}>
        {/* Puppy Head base */}
        <path d="M 8 20 Q 20 12 32 20 Q 34 32 20 34 Q 6 32 8 20" fill="#cc9966" stroke="#000" strokeWidth="2.5" />
        {/* Floppy ears wiggling */}
        <g style={{ 
          transformOrigin: '10px 14px', 
          animation: active ? 'earWiggle 0.3s infinite alternate ease-in-out' : 'earWiggle 2.5s infinite alternate ease-in-out' 
        }}>
          <path d="M 8 16 Q 1 20 4 30 Q 10 30 8 16" fill="#996633" stroke="#000" strokeWidth="1.8" />
        </g>
        <g style={{ 
          transformOrigin: '30px 14px', 
          animation: active ? 'earWiggle 0.3s infinite alternate-reverse ease-in-out' : 'earWiggle 2.5s infinite alternate-reverse ease-in-out' 
        }}>
          <path d="M 32 16 Q 39 20 36 30 Q 30 30 32 16" fill="#996633" stroke="#000" strokeWidth="1.8" />
        </g>
        {/* Eyes */}
        <circle cx="15" cy="21" r="2.5" fill="#000" />
        <circle cx="25" cy="21" r="2.5" fill="#000" />
        <circle cx="14" cy="20" r="0.8" fill="#fff" />
        <circle cx="24" cy="20" r="0.8" fill="#fff" />
        {/* Snout */}
        <ellipse cx="20" cy="27" rx="5" ry="3.5" fill="#fff" stroke="#000" strokeWidth="1.5" />
        <polygon points="18,25 22,25 20,27.5" fill="#000" />
        {/* Tongue wiggling when active */}
        <path d="M 18 29 C 18 33 22 33 22 29 Z" fill="#ff4d4d" stroke="#000" strokeWidth="1" 
          style={{ 
            transformOrigin: '20px 29px', 
            animation: active ? 'squishSquare 0.2s infinite alternate' : 'none' 
          }} 
        />
      </g>
    )
  },
  cat: {
    label: 'Kitty Cat',
    sound: 'meow',
    render: (active) => (
      <g style={{ transformOrigin: '20px 20px' }}>
        {/* Cat Ears */}
        <g style={{ 
          transformOrigin: '10px 20px', 
          animation: active ? 'earWiggle 0.4s infinite alternate ease-in-out' : 'none' 
        }}>
          <polygon points="8,20 13,9 17,21" fill="#e65100" stroke="#000" strokeWidth="1.8" />
        </g>
        <g style={{ 
          transformOrigin: '30px 20px', 
          animation: active ? 'earWiggle 0.4s infinite alternate-reverse ease-in-out' : 'none' 
        }}>
          <polygon points="32,20 27,9 23,21" fill="#e65100" stroke="#000" strokeWidth="1.8" />
        </g>
        {/* Head */}
        <path d="M 8 22 Q 20 14 32 22 Q 34 33 20 34 Q 6 33 8 22" fill="#ffa726" stroke="#000" strokeWidth="2.5" />
        {/* Shiny Green Eyes */}
        <circle cx="14" cy="23" r="3" fill="#26a69a" stroke="#000" strokeWidth="1.5" />
        <circle cx="13.5" cy="22" r="0.8" fill="#fff" />
        <circle cx="26" cy="23" r="3" fill="#26a69a" stroke="#000" strokeWidth="1.5" />
        <circle cx="25.5" cy="22" r="0.8" fill="#fff" />
        {/* Nose & Whiskers */}
        <path d="M 20 26 L 20 28 Q 18 29 18 30 M 20 28 Q 22 29 22 30" fill="none" stroke="#000" strokeWidth="1.5" />
        <polygon points="19,25 21,25 20,26" fill="#e65100" />
        
        {/* Whiskers */}
        <line x1="6" y1="26" x2="1" y2="25" stroke="#000" strokeWidth="1.2" />
        <line x1="6" y1="28" x2="0" y2="29" stroke="#000" strokeWidth="1.2" />
        <line x1="34" y1="26" x2="39" y2="25" stroke="#000" strokeWidth="1.2" />
        <line x1="34" y1="28" x2="40" y2="29" stroke="#000" strokeWidth="1.2" />
      </g>
    )
  },
  frog: {
    label: 'Frog Croak',
    sound: 'croak',
    render: (active) => (
      <g style={{ transformOrigin: '20px 20px' }}>
        {/* Left Eye Socket & eyeball */}
        <circle cx="12" cy="16" r="5.5" fill="#66bb6a" stroke="#000" strokeWidth="2" />
        <circle cx="12" cy="16" r="3.5" fill="#fff" />
        <circle cx="12" cy="16" r="1.5" fill="#000" 
          style={{ 
            transformOrigin: '12px 16px', 
            animation: 'frogBlink 4s infinite ease-in-out' 
          }} 
        />
        
        {/* Right Eye Socket & eyeball */}
        <circle cx="28" cy="16" r="5.5" fill="#66bb6a" stroke="#000" strokeWidth="2" />
        <circle cx="28" cy="16" r="3.5" fill="#fff" />
        <circle cx="28" cy="16" r="1.5" fill="#000" 
          style={{ 
            transformOrigin: '28px 16px', 
            animation: 'frogBlink 4s infinite ease-in-out' 
          }} 
        />
        
        {/* Body Head base */}
        <ellipse cx="20" cy="25" rx="15" ry="10" fill="#66bb6a" stroke="#000" strokeWidth="2.5" />
        {/* Wide happy smile (opens wider when active!) */}
        <path d={active ? "M 10 26 Q 20 36 30 26" : "M 12 27 Q 20 32 28 27"} fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        <circle cx="9" cy="25" r="2.5" fill="#ff7043" opacity="0.6" />
        <circle cx="31" cy="25" r="2.5" fill="#ff7043" opacity="0.6" />
      </g>
    )
  }
};

export default function CreateModule() {
  const [repeatCount, setRepeatCount] = useState(3);
  const [customLoop, setCustomLoop] = useState([]); // Array of keys, max length 4
  const [generatedPattern, setGeneratedPattern] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPlayIndex, setCurrentPlayIndex] = useState(-1);

  const handleAddItem = (key) => {
    if (isPlaying) return;
    playClick();
    if (customLoop.length < 4) {
      setCustomLoop([...customLoop, key]);
    }
  };

  const handleRemoveItem = (index) => {
    if (isPlaying) return;
    playClick();
    const updated = [...customLoop];
    updated.splice(index, 1);
    setCustomLoop(updated);
  };

  const handleClear = () => {
    if (isPlaying) return;
    playClick();
    setCustomLoop([]);
    setGeneratedPattern([]);
    setCurrentPlayIndex(-1);
  };

  const playItemSound = (soundType) => {
    if (soundType === 'pop') playPop();
    else if (soundType === 'click') playClick();
    else if (soundType === 'sprout') playSprout();
    else if (soundType === 'bark') playBark();
    else if (soundType === 'meow') playMeow();
    else if (soundType === 'croak') playCroak();
  };

  const handleGenerate = async () => {
    if (isPlaying || customLoop.length === 0) return;
    
    setIsPlaying(true);
    setGeneratedPattern([]);
    
    const totalItems = repeatCount * customLoop.length;
    let tempPattern = [];

    playRumble(totalItems * 0.4);

    for (let r = 0; r < repeatCount; r++) {
      for (let i = 0; i < customLoop.length; i++) {
        const itemKey = customLoop[i];
        const currentIdx = tempPattern.length;
        
        setCurrentPlayIndex(currentIdx);
        playItemSound(CREATIVE_ITEMS[itemKey].sound);

        tempPattern.push(itemKey);
        setGeneratedPattern([...tempPattern]);

        await new Promise((res) => setTimeout(res, 400));
      }
    }

    setIsPlaying(false);
    setCurrentPlayIndex(-1);
    playSuccess();
  };

  return (
    <div className="panel-clay animate-pop-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      
      {/* Sandbox Local keyframe animations */}
      <style>{`
        @keyframes earWiggle {
          0% { transform: rotate(-12deg); }
          100% { transform: rotate(12deg); }
        }
        @keyframes frogBlink {
          0%, 90%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        @keyframes squishSquare {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06, 0.94); }
        }
        @keyframes floatSmall {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(2deg); }
        }
        @keyframes swayFlower {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
      `}</style>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '1.6rem', color: '#fff' }}>
          🎨 Creative Sandbox: Loop Composer!
        </h2>
        <span style={{
          backgroundColor: 'rgba(255,255,255,0.08)',
          padding: '4px 12px',
          borderRadius: '999px',
          fontSize: '0.9rem',
          fontWeight: 'bold',
          color: 'hsl(var(--color-accent))'
        }}>
          FREEPLAY MODE
        </span>
      </div>

      <p style={{ fontSize: '1.15rem', color: '#d3caff', margin: '0 0 20px 0' }}>
        Create your own loops! Compose patterns with colors, shapes, and musical animals.
      </p>

      {/* Editor Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
        margin: '20px 0'
      }} className="tablet-grid">
        
        {/* Workspace Block Design */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Repeat Container */}
          <div className="panel-clay" style={{
            backgroundColor: 'rgba(233, 30, 99, 0.1)',
            border: '3px solid hsl(var(--color-accent))',
            borderRadius: '24px',
            padding: '24px'
          }}>
            
            {/* Repeat count selectors */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'hsl(var(--color-accent))' }}>🔁 REPEAT</span>
              
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      if (!isPlaying) {
                        playClick();
                        setRepeatCount(num);
                      }
                    }}
                    style={{
                      border: '2px solid #000',
                      borderRadius: '10px',
                      backgroundColor: repeatCount === num ? 'hsl(var(--color-accent))' : '#0c0422',
                      color: repeatCount === num ? '#fff' : '#c3b7f2',
                      padding: '6px 12px',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '0 3px 0px rgba(0,0,0,0.3)',
                      transition: 'transform 0.1s'
                    }}
                    className="hover-grow"
                    disabled={isPlaying}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>TIMES:</span>
            </div>

            {/* Loop Block Slots */}
            <div style={{
              backgroundColor: 'rgba(0,0,0,0.4)',
              border: '2px dashed rgba(255,255,255,0.15)',
              borderRadius: '16px',
              padding: '16px',
              minHeight: '80px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {customLoop.length === 0 ? (
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.95rem' }}>
                  Choose cards below to add to your loop!
                </span>
              ) : (
                customLoop.map((key, index) => (
                  <div
                    key={index}
                    onClick={() => handleRemoveItem(index)}
                    title="Click to remove"
                    className="hover-grow"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '2px solid rgba(255, 255, 255, 0.15)',
                      borderRadius: '12px',
                      padding: '8px',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                  >
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      {CREATIVE_ITEMS[key].render(isPlaying)}
                    </svg>
                    <span style={{
                      position: 'absolute',
                      top: '-6px',
                      right: '-6px',
                      backgroundColor: 'hsl(var(--color-danger))',
                      color: '#fff',
                      fontSize: '9px',
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid #000',
                      fontWeight: 'bold'
                    }}>X</span>
                  </div>
                ))
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px', justifyContent: 'flex-end' }}>
              <button
                className="btn-toy btn-secondary"
                onClick={handleClear}
                disabled={customLoop.length === 0 || isPlaying}
                style={{ padding: '6px 12px', fontSize: '0.9rem', borderRadius: '12px' }}
              >
                🗑️ Reset
              </button>
            </div>

          </div>

          {/* Items Drawer */}
          <div style={{
            backgroundColor: 'rgba(0,0,0,0.15)',
            borderRadius: '20px',
            padding: '15px',
            border: '1.5px solid rgba(255,255,255,0.05)'
          }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '0.95rem', fontWeight: 'bold', color: '#c3b7f2', textAlign: 'center' }}>
              CHOOSE ITEMS (MAX 4):
            </p>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '12px'
            }}>
              {Object.keys(CREATIVE_ITEMS).map((key) => (
                <button
                  key={key}
                  onClick={() => handleAddItem(key)}
                  disabled={customLoop.length >= 4 || isPlaying}
                  className="hover-grow"
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '10px 4px',
                    borderRadius: '16px',
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1.5px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    opacity: customLoop.length >= 4 ? 0.5 : 1
                  }}
                >
                  {/* High Quality cartoon SVG inside drawer instead of Emojis */}
                  <svg width="42" height="42" viewBox="0 0 40 40">
                    {CREATIVE_ITEMS[key].render(false)}
                  </svg>
                  <span style={{ fontSize: '0.75rem', color: '#ccc', fontWeight: 600 }}>{CREATIVE_ITEMS[key].label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Live Canvas Output (Right side) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#eae5ff' }}>
            🎉 Looping Canvas Output:
          </span>

          <div style={{
            backgroundColor: '#0c0422',
            border: '3px solid #000',
            borderRadius: '24px',
            padding: '20px',
            height: '270px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxShadow: 'inset 0 10px 20px rgba(0,0,0,0.6)',
            position: 'relative'
          }}>
            
            {/* Generated pattern items grid */}
            <div style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              width: '100%',
              justifyContent: 'center',
              alignContent: 'center',
              alignItems: 'center',
              overflowY: 'auto',
              maxHeight: '180px',
              padding: '10px 0'
            }}>
              {generatedPattern.length === 0 ? (
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.95rem', textAlign: 'center', marginTop: '50px' }}>
                  Your loop song canvas is empty.<br />Click play to compose!
                </span>
              ) : (
                generatedPattern.map((key, idx) => {
                  const isActive = currentPlayIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="animate-pop-in"
                      style={{
                        backgroundColor: isActive ? 'rgba(233, 30, 99, 0.25)' : 'rgba(255,255,255,0.06)',
                        border: isActive ? '2px solid hsl(var(--color-accent))' : '1.5px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        padding: '6px',
                        transform: isActive ? 'scale(1.2)' : 'none',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <svg width="32" height="32" viewBox="0 0 40 40">
                        {CREATIVE_ITEMS[key].render(isActive)}
                      </svg>
                    </div>
                  );
                })
              )}
            </div>

            {/* Play trigger button */}
            <button
              className="btn-toy btn-accent"
              onClick={handleGenerate}
              disabled={customLoop.length === 0 || isPlaying}
              style={{ width: '80%', marginBottom: '10px' }}
            >
              🎵 PLAY LOOP SONG!
            </button>

          </div>
        </div>

      </div>

      {/* Guide dialog */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        backgroundColor: 'rgba(255,255,255,0.03)',
        padding: '15px 20px',
        borderRadius: '20px',
        border: '1.5px solid rgba(255,255,255,0.05)'
      }}>
        <span style={{ fontSize: '2.5rem' }}>🤖</span>
        <div>
          <h4 style={{ margin: '0 0 4px 0', color: 'hsl(var(--color-accent))', fontSize: '1rem' }}>Loopi's Sandbox Tip:</h4>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#eae5ff', lineHeight: '1.4' }}>
            {isPlaying 
              ? "Listen! Every item plays its own musical sound note! 🎵" 
              : "Add animals to hear them bark, meow, and croak in a repeating loop! 🐶🐱🐸"}
          </p>
        </div>
      </div>

    </div>
  );
}
