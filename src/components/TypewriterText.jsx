import React, { useState, useEffect, useRef } from 'react';

const TypewriterText = ({ text, speed = 20 }) => {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    indexRef.current = 0;
    setDisplayed('');
    let cancelled = false;

    const type = () => {
      if (cancelled) return;
      if (indexRef.current < text.length) {
        setDisplayed(text.slice(0, indexRef.current + 1));
        indexRef.current++;
        timerRef.current = setTimeout(type, speed);
      }
    };
    type();

    return () => {
      cancelled = true;
      clearTimeout(timerRef.current);
    };
  }, [text, speed]);

  const lines = displayed.split('\n');
  return (
    <span className="typewriter-text">
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {line}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
      {displayed.length < text.length && <span className="cursor-blink">█</span>}
    </span>
  );
};

export default React.memo(TypewriterText);