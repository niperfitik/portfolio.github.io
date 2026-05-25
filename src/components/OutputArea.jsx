import React, { useRef, useEffect } from 'react';
import { useTerminal } from '../context/TerminalContext';
import TypewriterText from './TypewriterText';

const OutputArea = () => {
  const { history } = useTerminal();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  return (
    <div className="output-area">
      {history.map((item) => (
        <div key={item.id} className="output-item">
          {item.type === 'input' ? (
            <span className="command-echo">{item.content}</span>
          ) : typeof item.content === 'string' ? (
            <TypewriterText text={item.content} />
          ) : (
            <div className="fade-in-up">{item.content}</div>
          )}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default React.memo(OutputArea);