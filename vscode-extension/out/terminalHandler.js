"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleTerminalOutput = handleTerminalOutput;
const aiAssistant_1 = require("./aiAssistant");
let buffer = '';
function handleTerminalOutput(data) {
    buffer += data;
    if (buffer.includes('\n')) {
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const line of lines) {
            if (line.includes('error') || line.includes('Exception')) {
                (0, aiAssistant_1.processTerminalError)(line.trim());
            }
        }
    }
}
