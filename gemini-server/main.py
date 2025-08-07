# gemini-server/main.py
from fastapi import FastAPI
from pydantic import BaseModel
import google.generativeai as genai

genai.configure(api_key="AIzaSyBr0slabjrm5b2yBQKCNDeWf_VzkS86NNk")
model = genai.GenerativeModel("models/gemini-2.0-flash")

app = FastAPI()

class SuggestRequest(BaseModel):
    prompt: str
    project_path: str  # optional for context
    code_snippet: str

class BuildRequest(BaseModel):
    project_spec: str

@app.post("/suggest")
async def suggest(req: SuggestRequest):
    prompt = f"Project path: {req.project_path}\nCode:\n{req.code_snippet}\nTask: {req.prompt}"
    resp = model.generate_content(prompt)
    return {"suggestion": resp.text}

@app.post("/build")
async def build(req: BuildRequest):
    prompt = f"Create full project structure and code per this spec:\n{req.project_spec}"
    resp = model.generate_content(prompt)
    return {"project_plan": resp.text}
