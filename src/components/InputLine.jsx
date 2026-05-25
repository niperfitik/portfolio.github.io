import React, { useCallback, useEffect } from 'react';
import { useTerminal } from '../context/TerminalContext';
import Prompt from './Prompt';

const InputLine = () => {
  const { executeCommand, inputRef } = useTerminal();

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!inputRef.current) return;
    executeCommand(inputRef.current.value);
    inputRef.current.value = '';
  }, [executeCommand, inputRef]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [inputRef]);

  return (
    <form onSubmit={handleSubmit} className="input-line">
      <Prompt>visitor@portfolio:~$</Prompt>
      <input
        ref={inputRef}
        type="text"
        className="command-input"
        autoFocus
        autoComplete="off"
        spellCheck="false"
        aria-label="Type command"
      />
    </form>
  );
};

export default React.memo(InputLine);