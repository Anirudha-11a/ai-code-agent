import { processTerminalError } from './aiAssistant';

let buffer = '';

export function handleTerminalOutput(data: string) {
  buffer += data;

  if (buffer.includes('\n')) {
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      if (line.includes('error') || line.includes('Exception')) {
        processTerminalError(line.trim());
      }
    }
  }
}

