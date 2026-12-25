"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787";

export default function QuestionDetail() {
  const { id } = useParams();
  const router = useRouter();

  const [questionData, setQuestionData] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  const [author, setAuthor] = useState("");
  const [answerText, setAnswerText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const fetchData = async () => {
    const questionResponse = await fetch(`${API}/questions/${id}`);
    if (!questionResponse.ok) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    const fetchedQuestion = await questionResponse.json();
    setQuestionData(fetchedQuestion);

    const answersResponse = await fetch(`${API}/questions/${id}/answers`);
    if (answersResponse.ok) {
      const fetchedAnswers = await answersResponse.json();
      setAnswers(fetchedAnswers);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (!id) return;
    fetchData();
  }, [id]);

  const handleAnswerSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const submitResponse = await fetch(`${API}/questions/${id}/answers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ author, answer: answerText }),
    });

    if (!submitResponse.ok) {
      const errorData = await submitResponse.json();
      setErrorMessage(errorData.errorMessage || "Нэр, хариултаа бичнэ үү");
      return;
    }

    setAnswerText("");
    fetchData();
  };

  const handleDelete = async () => {
    const deleteResponse = await fetch(`${API}/questions/${id}`, {
      method: "DELETE",
    });

    if (deleteResponse.ok) {
      router.push("/");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-2xl mx-auto text-center text-slate-500">
          Уншиж байна...
        </div>
      </main>
    );
  }

  if (notFound || !questionData) {
    return (
      <main className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-4 bg-white p-8 rounded-2xl border border-slate-200">
          <h1 className="text-2xl font-bold text-slate-800">
            Асуулт олдсонгүй
          </h1>
          <Link
            href="/"
            className="inline-block text-blue-600 hover:underline font-medium"
          >
            ← Бүх асуулт
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Дээд навигаци ба Устгах товч */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-sm font-medium text-blue-600 hover:text-blue-800 transition"
          >
            ← Бүх асуулт
          </Link>

          <button
            onClick={handleDelete}
            className="text-sm font-medium text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-red-200 transition cursor-pointer"
          >
            🗑 Устгах
          </button>
        </div>

        {/* Асуултын хэсэг */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              {questionData.student}
            </span>
            <span
              className={`text-xs font-semibold px-3 py-1 rounded-full ${
                questionData.answered
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-amber-50 text-amber-700"
              }`}
            >
              {questionData.answered
                ? "✅ Хариулсан"
                : "⏳ Хариулт хүлээж байна"}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-slate-900 pt-1">
            {questionData.question}
          </h1>
        </div>

        {/* hariultiig jygsaah */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-800">
            Хариултууд ({answers.length})
          </h2>

          {answers.length === 0 ? (
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-slate-500 text-sm text-center">
              Одоогоор хариулт алга. Эхний хариултыг та бичээрэй.
            </div>
          ) : (
            answers.map((answerItem) => (
              <div
                key={answerItem.id}
                className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 space-y-1.5"
              >
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {answerItem.author}
                </span>
                <p className="text-slate-800">{answerItem.answer}</p>
              </div>
            ))
          )}
        </section>

        {/* hariulah uildel ene */}
        <form
          onSubmit={handleAnswerSubmit}
          className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4"
        >
          <h3 className="text-base font-semibold text-slate-800">
            Хариулт бичих
          </h3>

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
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              placeholder="Нэрээ оруулна уу..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Хариулт
            </label>
            <textarea
              rows={3}
              value={answerText}
              onChange={(event) => setAnswerText(event.target.value)}
              placeholder="Хариултаа бичнэ үү..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
          >
            Хариулах
          </button>
        </form>
      </div>
    </main>
  );
}
