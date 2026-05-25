import React from 'react';
import { useTerminal } from '../context/TerminalContext';
import OutputArea from './OutputArea';
import InputLine from './InputLine';
import Prompt from './Prompt';
import './Terminal.css';

const TerminalContainer = ({ children }) => {
  const { inputRef, theme } = useTerminal();

  return (
    <div
      className="terminal"
      data-theme={theme}
      onClick={() => inputRef.current?.focus()}
    >
      {children}
    </div>
  );
};

TerminalContainer.Output = OutputArea;
TerminalContainer.Input = InputLine;
TerminalContainer.Prompt = Prompt;

export default TerminalContainer;