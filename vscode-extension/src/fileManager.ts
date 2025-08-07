import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export async function applyFix({                    
  filePath,
  lineNumber,
  newCode,
}: {
  filePath: string;
  lineNumber: number;
  newCode: string;
}) {
  const uri = vscode.Uri.file(path.resolve(filePath));
  const document = await vscode.workspace.openTextDocument(uri);
  const editor = await vscode.window.showTextDocument(document);

  const edit = new vscode.WorkspaceEdit();
  const position = new vscode.Position(lineNumber, 0);
  edit.replace(uri, new vscode.Range(position, position.translate(1, 0)), newCode + '\n');
  await vscode.workspace.applyEdit(edit);
}
