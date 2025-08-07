import * as vscode from 'vscode';

export function registerCommands(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('aiCodeFixer.helloWorld', () => {
    vscode.window.showInformationMessage('AI Code Fixer Extension is Active!');
  });

  context.subscriptions.push(disposable);
}
