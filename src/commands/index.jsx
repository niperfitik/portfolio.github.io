import about from './about';
import projects from './projects';
import skills from './skills';
import contact from './contact';

const helpHandler = () =>
  `Available commands:
  help      - Show this help
  about     - About me
  projects  - View projects
  skills    - Technical skills
  contact   - Contact information
  theme     - Toggle dark/light theme
  clear     - Clear terminal`;

const clearHandler = (_, { clearHistory }) => {
  clearHistory();
};

const themeHandler = (_, { toggleTheme }) => {
  toggleTheme();
  return 'Theme toggled.';
};

const welcomeHandler = () => {
  const ascii = `
 █████╗ ███╗   ██╗ ██████╗ ███╗   ██╗
██╔══██╗████╗  ██║██╔═══██╗████╗  ██║
███████║██╔██╗ ██║██║   ██║██╔██╗ ██║
██╔══██║██║╚██╗██║██║   ██║██║╚██╗██║
██║  ██║██║ ╚████║╚██████╔╝██║ ╚████║
╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝  ╚═══╝
`;
  return `Welcome to the terminal portfolio. Type 'help' to get started.\n${ascii}`;
};

export default {
  help:     { handler: helpHandler },
  about:    { handler: about },
  projects:{ handler: projects },
  skills:   { handler: skills },
  contact:  { handler: contact },
  clear:    { handler: clearHandler },
  theme:    { handler: themeHandler },
  welcome:  { handler: welcomeHandler },
};