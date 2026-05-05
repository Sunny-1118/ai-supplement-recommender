"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ symptom: input }),
      });

      const data = await res.json();
      setResult(data);
    } catch (error) {
      alert("서버 연결 실패");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        padding: "40px 20px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
        }}
      >
        {/* 제목 */}
        <h1
          style={{
            fontSize: "26px",
            fontWeight: "700",
            marginBottom: "10px",
          }}
        >
          💊 영양제 추천 서비스
        </h1>

        <p style={{ color: "#6b7280", marginBottom: "20px" }}>
          증상을 입력하면 맞는 영양제를 추천해드려요
        </p>

        {/* 입력창 */}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="예: 무릎이 아파요 / 머리가 아파요"
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid #e5e7eb",
            fontSize: "16px",
            outline: "none",
          }}
        />

        {/* 버튼 */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            marginTop: "15px",
            width: "100%",
            padding: "14px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: loading ? "#9ca3af" : "#4f46e5",
            color: "white",
            fontWeight: "600",
            fontSize: "16px",
            cursor: "pointer",
            transition: "0.2s",
          }}
        >
          {loading ? "추천 중..." : "추천 받기"}
        </button>

        {/* 결과 */}
        {result && (
          <div style={{ marginTop: "30px" }}>
            {/* 성분 */}
            <div
              style={{
                background: "#f1f5f9",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "20px",
              }}
            >
              <h3 style={{ marginBottom: "5px" }}>✨ 추천 성분</h3>
              <p style={{ fontWeight: "600" }}>{result.ingredients}</p>
            </div>

            {/* 제품 */}
            <h3 style={{ marginBottom: "10px" }}>🛍 추천 제품</h3>

            {result.products.map((p: any, i: number) => (
              <div
                key={i}
                style={{
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  padding: "15px",
                  marginTop: "10px",
                  transition: "0.2s",
                }}
              >
                <h4 style={{ fontWeight: "600" }}>{p.name}</h4>
                <p style={{ color: "#6b7280" }}>{p.summary}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}