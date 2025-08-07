// import * as vscode from 'vscode';
// import axios from 'axios';

// export function activate(context: vscode.ExtensionContext) {
//   let disposable = vscode.commands.registerCommand('aiAgent.openChat', () => {
//     const panel = vscode.window.createWebviewPanel(
//       'aiCodeAgent',
//       'AI Code Agent',
//       vscode.ViewColumn.One,
//       { enableScripts: true }
//     );

//     panel.webview.html = getWebviewContent();

//     panel.webview.onDidReceiveMessage(async message => {
//       const rootPath = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath ?? 'Unknown path';
//       const editor = vscode.window.activeTextEditor;
//       const code = editor?.document.getText(editor.selection) ?? '';

//       if (message.command === 'suggest') {
//         const resp = await axios.post('http://localhost:8000/suggest', {
//           prompt: message.prompt,
//           project_path: rootPath,
//           code_snippet: code
//         });
//        panel.webview.postMessage({ reply: (resp.data as { suggestion: string }).suggestion });

//       }

//       if (message.command === 'build') {
//         const resp = await axios.post('http://localhost:8000/build', {
//           project_spec: message.prompt
//         });
//       panel.webview.postMessage({ reply: (resp.data as { project_plan: string }).project_plan });

//       }
//     });
//   });

//   context.subscriptions.push(disposable);
// }

// function getWebviewContent(): string {
//   return `
//   <!DOCTYPE html>
//   <html lang="en">
//   <body>
//     <h2>AI Code Agent</h2>
//     <textarea id="prompt" rows="6" style="width: 100%;"></textarea><br/>
//     <button onclick="send('suggest')">Suggest</button>
//     <button onclick="send('build')">Build Project</button>
//     <pre id="response" style="white-space: pre-wrap; background: #f3f3f3; padding: 10px;"></pre>

//     <script>
//       const vscode = acquireVsCodeApi();
//       function send(command) {
//         const prompt = document.getElementById('prompt').value;
//         vscode.postMessage({ command, prompt });
//       }

//       window.addEventListener('message', event => {
//         document.getElementById('response').textContent = event.data.reply;
//       });
//     </script>
//   </body>
//   </html>
//   `;
// }


import * as vscode from 'vscode';
import { handleTerminalOutput } from './terminalHandler';
import { registerCommands } from './commandRegistrar';

export function activate(context: vscode.ExtensionContext) {
  registerCommands(context);

  vscode.window.onDidOpenTerminal((terminal) => {
    terminal.processId?.then(() => {
      const terminalWatcher = (vscode.window as any).onDidWriteTerminalData?.((e: any) => {
        if (e.terminal === terminal) handleTerminalOutput(e.data);
      });

      if (terminalWatcher) context.subscriptions.push(terminalWatcher);
    });
  });
}

export function deactivate() {}
