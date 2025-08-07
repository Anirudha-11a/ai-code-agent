import * as vscode from 'vscode';
import { applyFix } from './fileManager';

export async function processTerminalError(errorLine: string) {
  const userConsent = await vscode.window.showQuickPick(
    ['Yes', 'No'],
    { placeHolder: `AI detected error: "${errorLine}". Fix it automatically?` }
  );

  if (userConsent === 'Yes') {
    const aiSuggestion = await generateFix(errorLine);
    if (aiSuggestion) {
      await applyFix(aiSuggestion);
    }
  }
}

async function generateFix(errorLine: string): Promise<{
  filePath: string;
  lineNumber: number;
  newCode: string;
}> {
  // For simplicity: stubbed. You can integrate with OpenAI, Gemini, local LLMs, etc.
  return {
    filePath: 'src/app.ts',
    lineNumber: 10,
    newCode: `console.log("Error fixed!");`,
  };
}
