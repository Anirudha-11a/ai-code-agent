"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
const vscode = __importStar(require("vscode"));
const axios_1 = __importDefault(require("axios"));
function activate(context) {
    let disposable = vscode.commands.registerCommand('aiAgent.openChat', () => {
        const panel = vscode.window.createWebviewPanel('aiCodeAgent', 'AI Code Agent', vscode.ViewColumn.One, { enableScripts: true });
        panel.webview.html = getWebviewContent();
        panel.webview.onDidReceiveMessage(async (message) => {
            const rootPath = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath ?? 'Unknown path';
            const editor = vscode.window.activeTextEditor;
            const code = editor?.document.getText(editor.selection) ?? '';
            if (message.command === 'suggest') {
                const resp = await axios_1.default.post('http://localhost:8000/suggest', {
                    prompt: message.prompt,
                    project_path: rootPath,
                    code_snippet: code
                });
                panel.webview.postMessage({ reply: resp.data.suggestion });
            }
            if (message.command === 'build') {
                const resp = await axios_1.default.post('http://localhost:8000/build', {
                    project_spec: message.prompt
                });
                panel.webview.postMessage({ reply: resp.data.project_plan });
            }
        });
    });
    context.subscriptions.push(disposable);
}
function getWebviewContent() {
    return `
  <!DOCTYPE html>
  <html lang="en">
  <body>
    <h2>AI Code Agent</h2>
    <textarea id="prompt" rows="6" style="width: 100%;"></textarea><br/>
    <button onclick="send('suggest')">Suggest</button>
    <button onclick="send('build')">Build Project</button>
    <pre id="response" style="white-space: pre-wrap; background: #f3f3f3; padding: 10px;"></pre>

    <script>
      const vscode = acquireVsCodeApi();
      function send(command) {
        const prompt = document.getElementById('prompt').value;
        vscode.postMessage({ command, prompt });
      }

      window.addEventListener('message', event => {
        document.getElementById('response').textContent = event.data.reply;
      });
    </script>
  </body>
  </html>
  `;
}
// import * as vscode from 'vscode';
// import { handleTerminalOutput } from './terminalHandler';
// import { registerCommands } from './commandRegistrar';
// export function activate(context: vscode.ExtensionContext) {
//   registerCommands(context);
//   vscode.window.onDidOpenTerminal((terminal) => {
//     terminal.processId?.then(() => {
//       const terminalWatcher = (vscode.window as any).onDidWriteTerminalData?.((e: any) => {
//         if (e.terminal === terminal) handleTerminalOutput(e.data);
//       });
//       if (terminalWatcher) context.subscriptions.push(terminalWatcher);
//     });
//   });
// }
// export function deactivate() {}
