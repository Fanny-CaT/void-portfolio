import { useEffect, useState } from 'react';

export const TerminalOverlay = () => {
  const [logs, setLogs] = useState<string[]>([]);
  
  useEffect(() => {
    const bootSequence = [
      "LOADING_VOID_CORE_V1.0.0...",
      "ESTABLISHING_SKRIFT_HANDLERS...",
      "MOUNTING_BLUEPRINT_ENGINE...",
      "NEURAL_LINK_ESTABLISHED",
      "READY_FOR_INPUT"
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < bootSequence.length) {
        setLogs(prev => [...prev, bootSequence[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '240px',
      padding: '12px',
      backgroundColor: 'rgba(10, 10, 11, 0.8)',
      border: '0.5px solid var(--rule-color)',
      fontFamily: 'var(--font-mono)',
      fontSize: '10px',
      color: 'var(--ink-accent)',
      zIndex: 100,
      backdropFilter: 'blur(4px)',
      pointerEvents: 'none'
    }}>
      {logs.map((log: string, index: number) => (
        <div key={index} style={{ marginBottom: '4px', opacity: 0.7 }}>
          {'>'} {log}
        </div>
      ))}
      <div className="cursor-blink" style={{ display: 'inline-block', width: '6px', height: '10px', backgroundColor: 'var(--ink-accent)' }} />
    </div>
  );
};

export default TerminalOverlay;
