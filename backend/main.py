from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS 설정 (frontend 연결 필수)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Request(BaseModel):
    symptom: str

@app.post("/recommend")
def recommend(req: Request):
    symptom = req.symptom

    if "무릎" in symptom:
        return {
            "ingredients": "MSM, 글루코사민",
            "products": [
                {"name": "관절케어 A", "summary": "무릎 통증 완화"},
                {"name": "관절케어 B", "summary": "가성비 좋음"},
                {"name": "관절케어 C", "summary": "흡수율 높음"},
            ]
        }

    if "머리" in symptom:
        return {
            "ingredients": "비타민 B, 마그네슘",
            "products": [
                {"name": "두통케어 A", "summary": "두통 완화"},
                {"name": "두통케어 B", "summary": "스트레스 감소"},
                {"name": "두통케어 C", "summary": "집중력 향상"},
            ]
        }

    return {
        "ingredients": "비타민C",
        "products": [
            {"name": "비타민 A", "summary": "면역력 강화"},
            {"name": "비타민 B", "summary": "피로 회복"},
            {"name": "비타민 C", "summary": "가성비"},
        ]
    }