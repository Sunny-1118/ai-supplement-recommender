# 💊 AI Supplement Recommender

사용자가 증상을 입력하면 적절한 영양제 성분과 제품을 추천해주는 웹 서비스입니다.

---

## 🚀 Demo

👉 https://ai-supplement-recommender.vercel.app

---

## 🧠 Features

- 증상 입력 기반 영양제 추천
- 성분 + 제품 추천 결과 제공
- 간단하고 직관적인 UI

---

## 🛠 Tech Stack

- Frontend: Next.js
- Backend: FastAPI
- Communication: Fetch API

---

## ⚙️ How to Run (Local)

### 1. Frontend 실행 (화면 띄우기)

```bash
cd frontend
npm install
npm run dev

### 2. Backend 실행 (추천 기능 서버)

```bash
cd backend
uvicorn main:app --reload
