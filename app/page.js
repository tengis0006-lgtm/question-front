"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787";

export default function Home() {
  const [questions, setQuestions] = useState([]);
  const [student, setStudent] = useState("");
  const [question, setQuestion] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const getQuestions = async () => {
    try {
      const response = await fetch(`${API}/questions`);
      if (response.ok) {
        const data = await response.json();
        setQuestions(data);
      }
    } catch (err) {
      console.error("Failed to fetch:", err);
    }
  };

  const askQuestion = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const response = await fetch(`${API}/questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student, question }),
    });

    if (!response.ok) {
      const data = await response.json();
      setErrorMessage(data.errorMessage || "Алдаа гарлаа");
      return;
    }

    setQuestion("");
    getQuestions();
  };

  useEffect(() => {
    getQuestions();
  }, []);

  const waitingQuestions = questions.filter((item) => !item.answered);
  const answeredQuestions = questions.filter((item) => item.answered);

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            📮 Асуултын самбар
          </h1>
          <p className="text-slate-500 mt-1">
            Асуултаа үлдээх эсвэл дарж хариулт бичнэ үү
          </p>
        </header>

        {/* asuuh heseg */}
        <form
          onSubmit={askQuestion}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
        >
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg font-medium">
              {errorMessage}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Нэр
            </label>
            <input
              type="text"
              value={student}
              onChange={(e) => setStudent(e.target.value)}
              placeholder="Нэрээ оруулна уу..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Асуулт
            </label>
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Асуултаа бичнэ үү..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
          >
            Асуух
          </button>
        </form>

        {/* hariult huleeh */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-800">
            ⏳ Хариулт хүлээж байна ({waitingQuestions.length})
          </h2>

          {waitingQuestions.length === 0 ? (
            <p className="text-sm text-slate-400">Хариулаагүй асуулт алга.</p>
          ) : (
            waitingQuestions.map((item) => (
              <Link
                key={item.id}
                href={`/${item.id}`}
                className="block bg-white p-5 rounded-xl shadow-sm border border-slate-200 hover:border-blue-400 hover:shadow transition"
              >
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                  {item.student}
                </span>
                <p className="text-slate-800 mt-2 font-medium">
                  {item.question}
                </p>
              </Link>
            ))
          )}
        </section>

        {/* hariulsniig hatuulah */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-600">
            ✅ Хариулсан ({answeredQuestions.length})
          </h2>

          {answeredQuestions.length === 0 ? (
            <p className="text-sm text-slate-400">Хариулсан асуулт алга.</p>
          ) : (
            answeredQuestions.map((item) => (
              <Link
                key={item.id}
                href={`/${item.id}`}
                className="block bg-slate-100 p-5 rounded-xl border border-slate-200 hover:border-slate-400 transition opacity-85"
              >
                <span className="text-xs font-medium text-slate-600 bg-slate-200 px-2.5 py-0.5 rounded-full">
                  {item.student}
                </span>
                <p className="text-slate-700 mt-2">{item.question}</p>
              </Link>
            ))
          )}
        </section>
      </div>
    </main>
  );
}
