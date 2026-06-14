import React, { useState } from 'react';
import { playClick, playPop, playSuccess, playError, playSprout } from '../utils/audio';

const SHAPES = {
  redCircle: {
    id: 'redCircle',
    type: 'color',
    color: 'red',
    render: () => (
      <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 4px 0px rgba(0,0,0,0.25))' }}>
        <circle cx="30" cy="30" r="24" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="5" fill="#fff" opacity="0.3" />
      </svg>
    )
  },
  blueCircle: {
    id: 'blueCircle',
    type: 'color',
    color: 'blue',
    render: () => (
      <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 4px 0px rgba(0,0,0,0.25))' }}>
        <circle cx="30" cy="30" r="24" fill="hsl(195, 90%, 55%)" stroke="#000" strokeWidth="2.5" />
        <circle cx="24" cy="24" r="5" fill="#fff" opacity="0.3" />
      </svg>
    )
  },
  greenSquare: {
    id: 'greenSquare',
    type: 'shape',
    color: 'green',
    render: () => (
      <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 4px 0px rgba(0,0,0,0.25))' }}>
        <rect x="8" y="8" width="44" height="44" rx="8" fill="hsl(145, 80%, 50%)" stroke="#000" strokeWidth="2.5" />
        <rect x="14" y="14" width="10" height="10" rx="2" fill="#fff" opacity="0.3" />
      </svg>
    )
  },
  yellowTriangle: {
    id: 'yellowTriangle',
    type: 'shape',
    color: 'yellow',
    render: () => (
      <svg width="60" height="60" viewBox="0 0 60 60" style={{ filter: 'drop-shadow(0 4px 0px rgba(0,0,0,0.25))' }}>
        <polygon points="30,6 56,52 4,52" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2.5" />
        <polygon points="30,16 42,42 18,42" fill="#fff" opacity="0.15" />
      </svg>
    )
  },
  redFlower: {
    id: 'redFlower',
    type: 'flower',
    color: 'red',
    render: (isSprouting) => (
      <svg width="60" height="60" viewBox="0 0 60 60" className={isSprouting ? "animate-grow-flower" : ""}>
        {/* Stem */}
        <path d="M 30 35 L 30 60" stroke="#4caf50" strokeWidth="4" strokeLinecap="round" />
        {/* Leaf */}
        <path d="M 30 48 Q 20 44 24 38 Q 30 44 30 48" fill="#4caf50" stroke="#000" strokeWidth="1.5" />
        {/* Flower Petals */}
        <g style={{ transformOrigin: '30px 30px' }}>
          <circle cx="30" cy="18" r="8" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2" />
          <circle cx="30" cy="42" r="8" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2" />
          <circle cx="18" cy="30" r="8" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2" />
          <circle cx="42" cy="30" r="8" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2" />
          {/* Center */}
          <circle cx="30" cy="30" r="7" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2" />
        </g>
      </svg>
    )
  },
  yellowFlower: {
    id: 'yellowFlower',
    type: 'flower',
    color: 'yellow',
    render: (isSprouting) => (
      <svg width="60" height="60" viewBox="0 0 60 60" className={isSprouting ? "animate-grow-flower" : ""}>
        {/* Stem */}
        <path d="M 30 35 L 30 60" stroke="#4caf50" strokeWidth="4" strokeLinecap="round" />
        {/* Leaf */}
        <path d="M 30 48 Q 40 44 36 38 Q 30 44 30 48" fill="#4caf50" stroke="#000" strokeWidth="1.5" />
        {/* Flower Petals */}
        <g style={{ transformOrigin: '30px 30px' }}>
          <circle cx="30" cy="18" r="8" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2" />
          <circle cx="30" cy="42" r="8" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2" />
          <circle cx="18" cy="30" r="8" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2" />
          <circle cx="42" cy="30" r="8" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2" />
          {/* Center */}
          <circle cx="30" cy="30" r="7" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2" />
        </g>
      </svg>
    )
  }
};

const LEVELS = [
  {
    level: 1,
    title: "🎨 Color Repeat",
    instruction: "Complete the red and blue circle pattern!",
    // Pattern: Red, Blue, Red, Blue, [Empty]
    pattern: ['redCircle', 'blueCircle', 'redCircle', 'blueCircle', null],
    targetPattern: ['redCircle', 'blueCircle', 'redCircle', 'blueCircle', 'redCircle'],
    choices: ['redCircle', 'blueCircle', 'greenSquare'],
    coreSize: 2 // repeating unit is Red Circle + Blue Circle (first 2 items)
  },
  {
    level: 2,
    title: "📐 Shape Repeat",
    instruction: "Complete the green square and yellow triangle pattern!",
    // Pattern: Green Square, Yellow Triangle, Green Square, Yellow Triangle, [Empty], [Empty]
    pattern: ['greenSquare', 'yellowTriangle', 'greenSquare', 'yellowTriangle', null, null],
    targetPattern: ['greenSquare', 'yellowTriangle', 'greenSquare', 'yellowTriangle', 'greenSquare', 'yellowTriangle'],
    choices: ['yellowTriangle', 'greenSquare', 'blueCircle'],
    coreSize: 2
  },
  {
    level: 3,
    title: "🌸 Garden Sprout",
    instruction: "Complete the flower garden loop!",
    // Pattern: Red Flower, Yellow Flower, Red Flower, Yellow Flower, Red Flower, [Empty]
    pattern: ['redFlower', 'yellowFlower', 'redFlower', 'yellowFlower', 'redFlower', null],
    targetPattern: ['redFlower', 'yellowFlower', 'redFlower', 'yellowFlower', 'redFlower', 'yellowFlower'],
    choices: ['redFlower', 'yellowFlower', 'yellowTriangle'],
    coreSize: 2
  }
];

export default function PracticeModule() {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [userPattern, setUserPattern] = useState([...LEVELS[0].pattern]);
  const [success, setSuccess] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);
  const [loopiReaction, setLoopiReaction] = useState("Tap the correct shape below!");
  const [sproutIndex, setSproutIndex] = useState(-1); // Index of sprout animation

  const currentLevel = LEVELS[currentLevelIdx];

  const handleChoiceClick = (shapeKey) => {
    if (success) return;

    // Find the first empty slot (null)
    const emptyIdx = userPattern.indexOf(null);
    if (emptyIdx === -1) return;

    // Validate if this is the correct shape
    const isCorrect = shapeKey === currentLevel.targetPattern[emptyIdx];

    if (isCorrect) {
      // Correct! Update pattern
      playPop();
      const updated = [...userPattern];
      updated[emptyIdx] = shapeKey;
      setUserPattern(updated);

      // Trigger sprout visual if level 3 (flower)
      if (currentLevel.level === 3) {
        setSproutIndex(emptyIdx);
        playSprout();
      }

      // Check if completely filled
      const nextEmptyIdx = updated.indexOf(null);
      if (nextEmptyIdx === -1) {
        // Round Success!
        setSuccess(true);
        playSuccess();
        setLoopiReaction("Wow! You found the loop! Look how it repeats! 🎉");
      } else {
        setLoopiReaction("Awesome! One more slot! 🌟");
      }
    } else {
      // Incorrect!
      playError();
      setShakeActive(true);
      setLoopiReaction("Oops! That doesn't match the loop. Try again! 🧐");
      setTimeout(() => setShakeActive(false), 500);
    }
  };

  const handleNextLevel = () => {
    playClick();
    const nextIdx = currentLevelIdx + 1;
    if (nextIdx < LEVELS.length) {
      setCurrentLevelIdx(nextIdx);
      setUserPattern([...LEVELS[nextIdx].pattern]);
      setSuccess(false);
      setSproutIndex(-1);
      setLoopiReaction("Let's solve the next pattern! What repeats?");
    } else {
      // Completed all
      setLoopiReaction("You are a Pattern Master! Onward to the Loop Machine! 🤖🏆");
    }
  };

  const handleReset = () => {
    playClick();
    setUserPattern([...currentLevel.pattern]);
    setSuccess(false);
    setSproutIndex(-1);
    setLoopiReaction("Let's try this level again! You can do it!");
  };

  return (
    <div className="panel-clay animate-pop-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '1.6rem', color: '#fff' }}>
          {currentLevel.title}
        </h2>
        <span style={{
          backgroundColor: 'rgba(255,255,255,0.08)',
          padding: '4px 12px',
          borderRadius: '999px',
          fontSize: '0.9rem',
          fontWeight: 'bold',
          color: 'hsl(var(--color-warning))'
        }}>
          LEVEL {currentLevel.level} / {LEVELS.length}
        </span>
      </div>

      <p style={{ fontSize: '1.2rem', color: '#d3caff', margin: '0 0 25px 0' }}>
        {currentLevel.instruction}
      </p>

      {/* Main Canvas Box */}
      <div className={`panel-clay ${success ? 'glow-active' : ''}`} style={{
        background: 'rgba(0,0,0,0.25)',
        border: '3px solid rgba(255,255,255,0.05)',
        borderRadius: '24px',
        padding: '30px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px',
        position: 'relative'
      }}>
        
        {/* Pattern Display Row */}
        <div style={{
          display: 'flex',
          gap: '15px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          padding: '10px'
        }}>
          {userPattern.map((shapeKey, idx) => {
            const isEmpty = shapeKey === null;
            const isTargetCore = idx < currentLevel.coreSize;
            
            return (
              <div 
                key={idx}
                className={isEmpty && shakeActive ? 'animate-shake' : ''}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  position: 'relative'
                }}
              >
                {/* Visual slot box */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '16px',
                  backgroundColor: isEmpty ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.05)',
                  border: isEmpty 
                    ? '3px dashed rgba(255,255,255,0.2)' 
                    : isTargetCore && success
                      ? '3px solid hsl(var(--color-success))'
                      : '3px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isEmpty ? 'inset 0 4px 10px rgba(0,0,0,0.5)' : 'none',
                  transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}>
                  {!isEmpty ? (
                    SHAPES[shapeKey].render(idx === sproutIndex)
                  ) : (
                    <span style={{ fontSize: '1.8rem', color: 'rgba(255,255,255,0.15)' }}>?</span>
                  )}
                </div>

                {/* Subtitle indices or identifiers for kids */}
                <span style={{ fontSize: '0.8rem', color: '#8d7ef2', fontWeight: 600 }}>
                  Item {idx + 1}
                </span>
              </div>
            );
          })}
        </div>

        {/* Core Loop Highlighter - Pedagogical Reinforcement */}
        {success && (
          <div className="animate-pop-in" style={{
            border: '2.5px solid hsl(var(--color-success))',
            backgroundColor: 'rgba(76, 175, 80, 0.08)',
            padding: '10px 20px',
            borderRadius: '16px',
            fontSize: '1rem',
            textAlign: 'center',
            color: '#caffd2',
            maxWidth: '500px'
          }}>
            🌟 <strong>Loop Core Found!</strong> The items <strong>1 and 2</strong> repeat over and over to make this whole pattern!
          </div>
        )}

        {/* Loopi's Response Message Bubble */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '15px',
          width: '100%',
          maxWidth: '600px',
          backgroundColor: 'rgba(255,255,255,0.04)',
          padding: '15px 20px',
          borderRadius: '20px',
          border: '1.5px solid rgba(255,255,255,0.05)'
        }}>
          <span style={{ fontSize: '2.2rem' }}>🤖</span>
          <span style={{ fontSize: '1.1rem', color: '#eae5ff', lineHeight: '1.4' }}>
            {loopiReaction}
          </span>
        </div>

      </div>

      {/* Choice Selector Tray */}
      {!success ? (
        <div style={{ marginTop: '25px', textAlign: 'center' }}>
          <p style={{ fontSize: '1.1rem', color: '#c3b7f2', margin: '0 0 15px 0', fontWeight: 'bold' }}>
            TAP A SHAPE TO FILL THE NEXT SLOT:
          </p>
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {currentLevel.choices.map((choiceKey) => (
              <button
                key={choiceKey}
                onClick={() => handleChoiceClick(choiceKey)}
                className="hover-grow"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '10px',
                  borderRadius: '18px',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  boxShadow: '0 6px 12px rgba(0,0,0,0.15)',
                  border: '2px solid rgba(255,255,255,0.08)'
                }}
              >
                {SHAPES[choiceKey].render(false)}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Action Buttons on Level Completion */
        <div style={{
          marginTop: '30px',
          display: 'flex',
          justifyContent: 'center',
          gap: '20px'
        }}>
          <button className="btn-toy btn-secondary" onClick={handleReset}>
            🔄 Play Again
          </button>
          
          {currentLevelIdx < LEVELS.length - 1 ? (
            <button className="btn-toy btn-success" onClick={handleNextLevel}>
              Level {currentLevelIdx + 2} ➡️
            </button>
          ) : (
            <div style={{
              fontSize: '1.2rem',
              color: 'hsl(var(--color-warning))',
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              🎉 You cleared all playground levels!
            </div>
          )}
        </div>
      )}

    </div>
  );
}
