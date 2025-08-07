# AI Code Agent with Gemini

An AI-powered coding assistant integrated into VS Code using Gemini.

## Features

- Get code suggestions based on selection + prompt
- Build full projects from high-level specs
- Gemini Pro API integration
- Side panel UI inside VS Code

## Setup

### Gemini Backend

```bash
cd gemini-server
python -m venv .venv
source .venv/bin/activate  # Or .venv\Scripts\activate on Windows
pip install -r requirements.txt
uvicorn main:app --reload
