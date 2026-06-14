import React, { useState, useEffect } from 'react';
import { playClick, playPop, playSuccess, playError, playRumble, playSqueak } from '../utils/audio';

const SHAPE_ICONS = {
  redCircle: {
    name: 'Red Circle',
    render: () => <circle cx="20" cy="20" r="16" fill="hsl(12, 95%, 55%)" stroke="#000" strokeWidth="2" />
  },
  blueCircle: {
    name: 'Blue Circle',
    render: () => <circle cx="20" cy="20" r="16" fill="hsl(195, 90%, 55%)" stroke="#000" strokeWidth="2" />
  },
  greenSquare: {
    name: 'Green Square',
    render: () => <rect x="5" y="5" width="30" height="30" rx="4" fill="hsl(145, 80%, 50%)" stroke="#000" strokeWidth="2" />
  },
  leftFoot: {
    name: 'Left Foot',
    render: () => (
      <g>
        <ellipse cx="20" cy="20" rx="14" ry="7" fill="hsl(42, 100%, 55%)" stroke="#000" strokeWidth="2" />
        <text x="17" y="23" fontSize="8" fontWeight="bold" fill="#000">L</text>
      </g>
    )
  },
  rightFoot: {
    name: 'Right Foot',
    render: () => (
      <g>
        <ellipse cx="20" cy="20" rx="14" ry="7" fill="hsl(335, 95%, 60%)" stroke="#000" strokeWidth="2" />
        <text x="17" y="23" fontSize="8" fontWeight="bold" fill="#000">R</text>
      </g>
    )
  }
};

const CHALLENGES = [
  {
    level: 1,
    title: "🎈 Easy Two-Step",
    targetPattern: ['redCircle', 'blueCircle', 'redCircle', 'blueCircle'],
    inventory: ['redCircle', 'blueCircle'],
    hint: "Make: Red, Blue, Red, Blue"
  },
  {
    level: 2,
    title: "🌟 Three-Item Loop",
    targetPattern: ['redCircle', 'blueCircle', 'greenSquare', 'redCircle', 'blueCircle', 'greenSquare'],
    inventory: ['redCircle', 'blueCircle', 'greenSquare'],
    hint: "Make: Red, Blue, Green, Red, Blue, Green"
  },
  {
    level: 3,
    title: "🚶‍♂️ Walking Steps Loop",
    targetPattern: ['leftFoot', 'rightFoot', 'leftFoot', 'rightFoot', 'leftFoot', 'rightFoot'],
    inventory: ['leftFoot', 'rightFoot'],
    hint: "Make: Left, Right, Left, Right, Left, Right"
  }
];

export default function CodeModule() {
  const [currentChalIdx, setCurrentChalIdx] = useState(0);
  const [repeatCount, setRepeatCount] = useState(2);
  const [loopBody, setLoopBody] = useState([]); // Array of keys, max length 3
  const [outputBelt, setOutputBelt] = useState([]);
  
  // Conveyor Belt Running States
  const [isRunning, setIsRunning] = useState(false);
  const [runIndex, setRunIndex] = useState(-1);
  const [activeLoopIndex, setActiveLoopIndex] = useState(-1);
  
  // Result States
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [bugDiagnostic, setBugDiagnostic] = useState("");

  const challenge = CHALLENGES[currentChalIdx];

  // Reset states when changing challenges
  const resetChallengeStates = (idx) => {
    setCurrentChalIdx(idx);
    setRepeatCount(2);
    setLoopBody([]);
    setOutputBelt([]);
    setIsRunning(false);
    setRunIndex(-1);
    setActiveLoopIndex(-1);
    setIsSuccess(false);
    setHasRun(false);
    setBugDiagnostic("");
  };

  const handleAddToLoop = (key) => {
    if (isRunning || isSuccess) return;
    playClick();
    if (loopBody.length < 3) {
      setLoopBody([...loopBody, key]);
    }
  };

  const handleClearLoop = () => {
    if (isRunning || isSuccess) return;
    playClick();
    setLoopBody([]);
    setOutputBelt([]);
    setHasRun(false);
    setBugDiagnostic("");
  };

  const adjustRepeat = (amount) => {
    if (isRunning || isSuccess) return;
    playClick();
    setRepeatCount((prev) => Math.max(2, Math.min(5, prev + amount)));
  };

  // Run the Loop Machine Sequencer
  const handleRunMachine = async () => {
    if (isRunning || loopBody.length === 0) return;
    
    setIsRunning(true);
    setHasRun(false);
    setOutputBelt([]);
    setBugDiagnostic("");
    
    const totalSteps = repeatCount * loopBody.length;
    let tempBelt = [];
    
    playRumble(totalSteps * 0.5);

    // Iteration sequence
    for (let r = 0; r < repeatCount; r++) {
      for (let i = 0; i < loopBody.length; i++) {
        setActiveLoopIndex(i);
        setRunIndex(r);
        
        // Print shape onto the belt
        playPop();
        tempBelt.push(loopBody[i]);
        setOutputBelt([...tempBelt]);
        
        // Wait 450ms before next print
        await new Promise((res) => setTimeout(res, 450));
      }
    }

    // Sequence completed!
    setIsRunning(false);
    setActiveLoopIndex(-1);
    setRunIndex(-1);
    setHasRun(true);

    // Validate result
    const expected = challenge.targetPattern;
    const isMatching = JSON.stringify(tempBelt) === JSON.stringify(expected);

    if (isMatching) {
      setIsSuccess(true);
      playSuccess();
    } else {
      setIsSuccess(false);
      playError();
      
      // Determine what went wrong to help child learn
      if (tempBelt.length !== expected.length) {
        setBugDiagnostic(
          `Target belt needs ${expected.length} items, but your machine printed ${tempBelt.length} items! Check your repeat count.`
        );
      } else {
        setBugDiagnostic(
          "The number of shapes is correct, but they are in the wrong order! Re-arrange the cards inside your repeat block."
        );
      }
      playSqueak();
    }
  };

  const handleNextChallenge = () => {
    const nextIdx = currentChalIdx + 1;
    if (nextIdx < CHALLENGES.length) {
      resetChallengeStates(nextIdx);
    }
  };

  const handleTryAgain = () => {
    setOutputBelt([]);
    setHasRun(false);
    setIsSuccess(false);
    setBugDiagnostic("");
  };

  return (
    <div className="panel-clay animate-pop-in" style={{ maxWidth: '900px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0, fontSize: '1.6rem', color: '#fff' }}>
          🤖 The Loop Machine: {challenge.title}
        </h2>
        <span style={{
          backgroundColor: 'rgba(255,255,255,0.08)',
          padding: '4px 12px',
          borderRadius: '999px',
          fontSize: '0.9rem',
          fontWeight: 'bold',
          color: 'hsl(var(--color-secondary))'
        }}>
          CHALLENGE {currentChalIdx + 1} / {CHALLENGES.length}
        </span>
      </div>

      {/* Target belt layout */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#eae5ff' }}>
            🎯 Target Pattern (Goal):
          </span>
          <span style={{ fontSize: '0.9rem', color: '#ffd56b' }}>
            💡 Hint: {challenge.hint}
          </span>
        </div>
        
        {/* Conveyor Box */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.03)',
          border: '2px solid rgba(255,255,255,0.08)',
          borderRadius: '20px',
          padding: '12px 20px',
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {challenge.targetPattern.map((key, idx) => (
            <div key={idx} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'rgba(0,0,0,0.2)',
              borderRadius: '12px',
              padding: '6px',
              border: '1.5px solid rgba(255,255,255,0.05)'
            }}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                {SHAPE_ICONS[key].render()}
              </svg>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px',
        margin: '25px 0'
      }} className="tablet-grid">
        
        {/* Visual Programming Block (Left side) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#eae5ff' }}>
            💻 Program your Loop:
          </span>

          {/* Loop Block Container */}
          <div className={`panel-clay ${isRunning ? 'glow-active' : ''}`} style={{
            backgroundColor: 'rgba(100, 50, 200, 0.15)',
            border: '3px solid hsl(var(--color-primary))',
            borderRadius: '24px',
            padding: '24px',
            position: 'relative'
          }}>
            {/* Header / Repeat Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#ffbaf0' }}>🔁 REPEAT</span>
              
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  className="btn-toy btn-secondary" 
                  onClick={() => adjustRepeat(-1)}
                  disabled={repeatCount <= 2 || isRunning || isSuccess}
                  style={{ padding: '4px 12px', fontSize: '1rem', borderRadius: '10px' }}
                >
                  -
                </button>
                <span style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold', 
                  backgroundColor: '#0c0422',
                  padding: '4px 16px',
                  borderRadius: '12px',
                  border: '2px solid #000',
                  minWidth: '24px',
                  textAlign: 'center'
                }}>
                  {repeatCount}
                </span>
                <button 
                  className="btn-toy btn-secondary" 
                  onClick={() => adjustRepeat(1)}
                  disabled={repeatCount >= 5 || isRunning || isSuccess}
                  style={{ padding: '4px 12px', fontSize: '1rem', borderRadius: '10px' }}
                >
                  +
                </button>
              </div>

              <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>TIMES:</span>
            </div>

            {/* Loop Body Box */}
            <div style={{
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              border: '2.5px dashed rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              padding: '16px',
              minHeight: '80px',
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}>
              {loopBody.length === 0 ? (
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.95rem' }}>
                  Drag/Tap cards below to insert here!
                </span>
              ) : (
                loopBody.map((key, index) => {
                  const isActive = isRunning && activeLoopIndex === index;
                  return (
                    <div 
                      key={index} 
                      style={{
                        backgroundColor: isActive ? 'hsl(var(--color-success))' : 'rgba(255,255,255,0.06)',
                        border: isActive ? '2px solid #000' : '2px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        padding: '8px',
                        transition: 'background-color 0.15s ease',
                        transform: isActive ? 'scale(1.1)' : 'none'
                      }}
                    >
                      <svg width="40" height="40" viewBox="0 0 40 40">
                        {SHAPE_ICONS[key].render()}
                      </svg>
                    </div>
                  );
                })
              )}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px', justifyContent: 'flex-end' }}>
              <button 
                className="btn-toy btn-secondary" 
                onClick={handleClearLoop}
                disabled={loopBody.length === 0 || isRunning || isSuccess}
                style={{ padding: '6px 12px', fontSize: '0.9rem', borderRadius: '12px' }}
              >
                🗑️ Clear
              </button>
            </div>
          </div>

          {/* Cards Inventory Selector */}
          {!isSuccess && (
            <div style={{
              backgroundColor: 'rgba(0,0,0,0.15)',
              borderRadius: '20px',
              padding: '15px',
              border: '1.5px solid rgba(255,255,255,0.05)'
            }}>
              <p style={{ margin: '0 0 10px 0', fontSize: '0.95rem', fontWeight: 'bold', color: '#c3b7f2' }}>
                CHOOSE CARDS TO REPEAT:
              </p>
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                {challenge.inventory.map((key) => (
                  <button
                    key={key}
                    onClick={() => handleAddToLoop(key)}
                    disabled={loopBody.length >= 3 || isRunning || isSuccess}
                    className="hover-grow"
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '8px',
                      borderRadius: '14px',
                      backgroundColor: 'rgba(255,255,255,0.05)',
                      border: '1.5px solid rgba(255,255,255,0.08)',
                      opacity: loopBody.length >= 3 ? 0.5 : 1
                    }}
                  >
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      {SHAPE_ICONS[key].render()}
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Output Conveyor Belt (Right side) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#eae5ff' }}>
            ⚙️ Conveyor Belt Output:
          </span>

          <div style={{
            backgroundColor: '#0c0422',
            border: '3px solid #000',
            borderRadius: '24px',
            padding: '20px',
            height: '240px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: 'inset 0 10px 20px rgba(0,0,0,0.6)'
          }}>
            
            {/* Belt Output Items */}
            <div style={{
              display: 'flex',
              gap: '10px',
              padding: '10px',
              overflowX: 'auto',
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '60px',
              zIndex: 5
            }}>
              {outputBelt.length === 0 ? (
                <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.95rem', textAlign: 'center' }}>
                  Conveyor Belt is empty. Press RUN!
                </span>
              ) : (
                outputBelt.map((key, idx) => (
                  <div 
                    key={idx} 
                    className="animate-pop-in"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      border: '1.5px solid rgba(255,255,255,0.15)',
                      borderRadius: '12px',
                      padding: '4px'
                    }}
                  >
                    <svg width="36" height="36" viewBox="0 0 36 36">
                      {SHAPE_ICONS[key].render()}
                    </svg>
                  </div>
                ))
              )}
            </div>

            {/* Conveyor Belt Graphics */}
            <div style={{
              width: '105%',
              height: '35px',
              backgroundImage: 'repeating-linear-gradient(45deg, #1b0c3f, #1b0c3f 15px, #261259 15px, #261259 30px)',
              backgroundSize: '60px 60px',
              borderTop: '3px solid #000',
              borderBottom: '3px solid #000',
              animation: isRunning ? 'conveyorMove 0.8s linear infinite' : 'none',
              position: 'absolute',
              bottom: '50px',
              zIndex: 1
            }} />

            {/* Run Button / Success Messages */}
            <div style={{ zIndex: 5, width: '100%', display: 'flex', justifyContent: 'center' }}>
              {!hasRun ? (
                <button
                  className="btn-toy btn-success"
                  onClick={handleRunMachine}
                  disabled={loopBody.length === 0 || isRunning}
                  style={{ width: '80%' }}
                >
                  🚀 RUN MACHINE!
                </button>
              ) : (
                <div style={{ display: 'flex', gap: '15px', width: '100%', justifyContent: 'center' }}>
                  {isSuccess ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'hsl(var(--color-success))', fontWeight: 'bold', fontSize: '1.1rem' }}>
                        🎉 Perfect Pattern Matching!
                      </span>
                      {currentChalIdx < CHALLENGES.length - 1 ? (
                        <button className="btn-toy btn-primary" onClick={handleNextChallenge}>
                          Next Challenge ➡️
                        </button>
                      ) : (
                        <span style={{ color: 'hsl(var(--color-warning))', fontWeight: 'bold' }}>
                          🏆 All Machine Loops Solved!
                        </span>
                      )}
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: 'hsl(var(--color-danger))', fontWeight: 'bold', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        🐛 BUG DETECTED!
                      </span>
                      <button className="btn-toy btn-warning" onClick={handleTryAgain} style={{ padding: '6px 16px', fontSize: '1rem' }}>
                        🔧 Debug Code
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Loopi Diagnostic Advice */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        backgroundColor: 'rgba(255,255,255,0.03)',
        padding: '16px 20px',
        borderRadius: '20px',
        border: '1.5px solid rgba(255,255,255,0.05)'
      }}>
        <span style={{ fontSize: '2.5rem', animation: isRunning ? 'spin 1s linear infinite' : 'none' }}>🤖</span>
        <div>
          <h4 style={{ margin: '0 0 4px 0', color: '#ffbaf0', fontSize: '1rem' }}>Loopi's Live Code Inspector:</h4>
          <p style={{ margin: 0, fontSize: '0.95rem', color: '#eae5ff', lineHeight: '1.4' }}>
            {isRunning && `Executing iteration ${runIndex + 1} of ${repeatCount}...`}
            {!isRunning && !hasRun && "Assemble your repeat instruction cards and tap RUN! Let's build the shortcut!"}
            {!isRunning && hasRun && isSuccess && "Wow, that was super efficient! Your loop code compiled perfectly!"}
            {!isRunning && hasRun && !isSuccess && (
              <span style={{ color: '#ffb5b5' }}>
                {bugDiagnostic}
              </span>
            )}
          </p>
        </div>
      </div>

    </div>
  );
}
