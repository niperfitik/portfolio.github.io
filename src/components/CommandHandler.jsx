import React from 'react';
import commands from '../commands';

const CommandHandler = ({ command, args = [], render }) => {
  if (!commands[command]) return <div>Unknown command</div>;
  const output = commands[command].handler(args, {
    addOutput: () => {},
    clearHistory: () => {},
    toggleTheme: () => {},
  });
  return render ? render(output) : <div>{output}</div>;
};

export default CommandHandler;