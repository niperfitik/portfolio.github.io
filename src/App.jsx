import React from 'react';
import { TerminalProvider } from './context/TerminalContext';
import Terminal from './components/Terminal';
import MatrixRain from './components/MatrixRain';

export default function App() {
  return (
    <TerminalProvider>
      <MatrixRain />
      <Terminal>
        <Terminal.Output />
        <Terminal.Input />
      </Terminal>
    </TerminalProvider>
  );
}