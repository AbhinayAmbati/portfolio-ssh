'use client';


import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { TerminalLine } from '@/types';
import { getCommandHandler } from '@/lib/commands';


export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isBooting, setIsBooting] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Function to scroll to bottom
  const scrollToBottom = () => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  };

  // Boot-up animation
  useEffect(() => {
    const bootSequence = [
      { delay: 0, content: 'Initializing Abhinay Ambati CLI v1.0.3...', type: 'system' as const },
      { delay: 800, content: 'Loading modules...', type: 'system' as const },
      { delay: 1400, content: 'Connecting to developer instance...', type: 'system' as const },
      { delay: 2000, content: 'Fetching portfolio data...', type: 'system' as const },
      { delay: 2600, content: '✓ System ready.', type: 'system' as const },
      { delay: 3200, content: '', type: 'output' as const },
      { delay: 3400, content: "Type 'help' to see available commands.", type: 'output' as const },
      { delay: 3600, content: '', type: 'output' as const },
    ];


    bootSequence.forEach(({ delay, content, type }) => {
      setTimeout(() => {
        setLines((prev) => [
          ...prev,
          {
            id: `boot-${Date.now()}-${Math.random()}`,
            type,
            content,
            timestamp: new Date(),
          },
        ]);
      }, delay);
    });


    setTimeout(() => {
      setIsBooting(false);
      inputRef.current?.focus();
    }, 3800);
  }, []);


  // Auto-scroll to bottom whenever lines change
  useEffect(() => {
    // Use double requestAnimationFrame for more reliable scrolling
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToBottom();
      });
    });
  }, [lines]);


  // Focus input when clicking anywhere on terminal
  useEffect(() => {
    const handleClick = () => {
      if (!isBooting && !isProcessing) {
        inputRef.current?.focus();
      }
    };


    const terminal = terminalRef.current;
    if (terminal) {
      terminal.addEventListener('click', handleClick);
      return () => terminal.removeEventListener('click', handleClick);
    }
  }, [isBooting, isProcessing]);


  const addLine = (type: TerminalLine['type'], content: string) => {
    setLines((prev) => [
      ...prev,
      {
        id: `line-${Date.now()}-${Math.random()}`,
        type,
        content,
        timestamp: new Date(),
      },
    ]);
  };


  const executeCommand = async (input: string) => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;


    // Add command to history
    setCommandHistory((prev) => [...prev, trimmedInput]);
    setHistoryIndex(-1);


    // Display the command
    addLine('input', `$ ${trimmedInput}`);
    setCurrentInput('');
    setIsProcessing(true);


    // Special handling for clear command
    if (trimmedInput === 'clear') {
      setLines([]);
      setIsProcessing(false);
      return;
    }


    // Get command handler
    const handler = getCommandHandler(trimmedInput);


    if (handler) {
      try {
        const result = await handler();
        
        if (result.error) {
          addLine('error', result.error);
        } else if (result.output && Array.isArray(result.output)) {
          result.output.forEach((line) => {
            addLine('output', line);
          });
        } else {
          addLine('error', 'Invalid command output format');
        }
      } catch (error) {
        addLine('error', `Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`);
        console.error('Command execution error:', error);
      }
    } else {
      addLine('error', `Command not found: ${trimmedInput}`);
      addLine('output', '');
      addLine('output', "Type 'help' to see available commands.");
      addLine('output', '');
    }


    setIsProcessing(false);
  };


  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex] || '');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Could add tab completion here
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };


  return (
    <div
      ref={terminalRef}
      className="terminal-container"
    >
      <div className="terminal-header">
        <div className="terminal-buttons">
          <span className="terminal-button close"></span>
          <span className="terminal-button minimize"></span>
          <span className="terminal-button maximize"></span>
        </div>
        <div className="terminal-title">abhinayambati@portfolio ~ ssh</div>
        <a 
          href="https://abhinayambati.codes" 
          target="_blank" 
          rel="noopener noreferrer"
          className="terminal-portfolio-link"
          title="Visit Portfolio"
        >
          🌐 abhinayambati.codes
        </a>
      </div>


      <div className="terminal-body">
        {lines.map((line) => (
          <div key={line.id} className={`terminal-line terminal-line-${line.type}`}>
            {line.content}
          </div>
        ))}


        {!isBooting && (
          <div className="terminal-input-line">
            <span className="terminal-prompt">$ </span>
            <input
              ref={inputRef}
              type="text"
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isProcessing}
              className="terminal-input"
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
            />
          </div>
        )}
      </div>
    </div>
  );
}