import React, { createContext, useContext, useReducer, useCallback, useRef, useEffect } from 'react';
import commands from '../commands';

const TerminalContext = createContext();

const initialState = {
  history: [],
  theme: 'dark',
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_OUTPUT':
      return { ...state, history: [...state.history, { id: action.payload.id, type: action.payload.type || 'output', content: action.payload.content }] };
    case 'CLEAR':
      return { ...state, history: [] };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}

let nextId = 1;
const generateId = () => nextId++;

export function TerminalProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const inputRef = useRef(null);

  const addOutput = useCallback((content, type = 'output') => {
    dispatch({ type: 'ADD_OUTPUT', payload: { id: generateId(), type, content } });
  }, []);

  const clearHistory = useCallback(() => dispatch({ type: 'CLEAR' }), []);

  const toggleTheme = useCallback(() => {
    const newTheme = state.theme === 'dark' ? 'light' : 'dark';
    dispatch({ type: 'SET_THEME', payload: newTheme });
  }, [state.theme]);

  const executeCommand = useCallback((cmdLine) => {
    const trimmed = cmdLine.trim();
    if (!trimmed) return;

    addOutput(`visitor@portfolio:~$ ${trimmed}`, 'input');
    const [cmd, ...args] = trimmed.split(/\s+/);
    const command = commands[cmd];

    if (command) {
      const result = command.handler(args, { addOutput, clearHistory, toggleTheme });
      if (result !== undefined && result !== null) addOutput(result);
    } else {
      addOutput(`command not found: ${cmd}. Type 'help' for available commands.`);
    }
  }, [addOutput, clearHistory, toggleTheme]);

  // Автоматическое приветствие
  useEffect(() => {
    const welcome = commands['welcome'];
    if (welcome) {
      const result = welcome.handler([], { addOutput, clearHistory, toggleTheme });
      if (result) addOutput(result);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  return (
    <TerminalContext.Provider value={{
      history: state.history,
      theme: state.theme,
      addOutput,
      clearHistory,
      executeCommand,
      toggleTheme,
      inputRef,
    }}>
      {children}
    </TerminalContext.Provider>
  );
}

export function useTerminal() {
  const ctx = useContext(TerminalContext);
  if (!ctx) throw new Error('useTerminal must be used within TerminalProvider');
  return ctx;
}

export default TerminalContext;