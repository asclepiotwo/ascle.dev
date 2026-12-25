import { toggleTheme } from './theme';

interface ConsoleProject {
  title: string;
  tagline: string;
  status: string;
  url?: string;
}

interface ConsoleLink {
  label: string;
  handle: string;
  url: string;
}

interface ConsolePayload {
  welcome: string;
  prompt: string;
  whoami: string;
  unknownCommand: string;
  themeSwitched: string;
  helpLines: string[];
  projects: ConsoleProject[];
  links: ConsoleLink[];
}

export function initDebugConsole(): void {
  const dataEl = document.getElementById('ascle-console-data');
  const trigger = document.querySelector<HTMLButtonElement>('[data-console-trigger]');
  const panel = document.querySelector<HTMLElement>('[data-console-panel]');
  const closeBtn = document.querySelector<HTMLButtonElement>('[data-console-close]');
  const output = document.querySelector<HTMLElement>('[data-console-output]');
  const form = document.querySelector<HTMLFormElement>('[data-console-form]');
  const input = document.querySelector<HTMLInputElement>('[data-console-input]');

  if (!dataEl || !trigger || !panel || !closeBtn || !output || !form || !input) {
    return;
  }

  let data: ConsolePayload;
  try {
    data = JSON.parse(dataEl.textContent || '{}') as ConsolePayload;
  } catch {
    return;
  }

  const history: string[] = [];
  let historyIndex = -1;
  let initialized = false;

  const appendLine = (text: string, variant: 'info' | 'cmd' | 'muted' | 'error' = 'info') => {
    const line = document.createElement('div');
    line.className = `console-line console-line--${variant}`;
    line.textContent = text;
    output.appendChild(line);
  };

  const appendLinkLine = (prefix: string, label: string, url: string) => {
    const line = document.createElement('div');
    line.className = 'console-line console-line--info';

    const span = document.createElement('span');
    span.textContent = `${prefix} `;
    line.appendChild(span);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.textContent = label;
    if (/^https?:\/\//.test(url)) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    anchor.className = 'console-link';
    line.appendChild(anchor);

    output.appendChild(line);
  };

  const scrollToBottom = () => {
    output.scrollTop = output.scrollHeight;
  };

  const openPanel = () => {
    panel.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    if (!initialized) {
      appendLine(data.welcome, 'muted');
      initialized = true;
    }
    input.focus();
    scrollToBottom();
  };

  const closePanel = () => {
    panel.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    trigger.focus();
  };

  const runCommand = (raw: string) => {
    const command = raw.trim();
    if (!command) return;

    history.push(command);
    historyIndex = history.length;
    appendLine(`${data.prompt} ${command}`, 'cmd');

    const normalized = command.toLowerCase();

    switch (normalized) {
      case 'help':
      case '?':
        data.helpLines.forEach((line) => appendLine(line, 'info'));
        break;

      case 'whoami':
        appendLine(data.whoami, 'info');
        break;

      case 'projects':
        data.projects.forEach((project) => {
          const prefix = `[${project.status}] ${project.title} — ${project.tagline}`;
          if (project.url) {
            appendLinkLine(prefix, project.url, project.url);
          } else {
            appendLine(prefix, 'info');
          }
        });
        break;

      case 'links':
        data.links.forEach((link) => {
          appendLinkLine(`${link.label}:`, `${link.handle} (${link.url})`, link.url);
        });
        break;

      case 'theme': {
        const next = toggleTheme();
        appendLine(`${data.themeSwitched} ${next}.`, 'muted');
        break;
      }

      case 'clear':
        output.replaceChildren();
        break;

      default:
        appendLine(data.unknownCommand, 'error');
        break;
    }

    scrollToBottom();
  };

  trigger.addEventListener('click', () => {
    if (panel.hidden) {
      openPanel();
    } else {
      closePanel();
    }
  });

  closeBtn.addEventListener('click', closePanel);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    runCommand(input.value);
    input.value = '';
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.max(0, historyIndex - 1);
      input.value = history[historyIndex] ?? '';
    } else if (event.key === 'ArrowDown') {
      if (history.length === 0) return;
      event.preventDefault();
      historyIndex = Math.min(history.length, historyIndex + 1);
      input.value = history[historyIndex] ?? '';
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) {
      closePanel();
    }
  });
}
