"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { assessmentQuestions, badgeFor } from "@/data/assessments";

export default function AssessmentPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    () => Array(assessmentQuestions.length).fill(null),
  );
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);

  const total = assessmentQuestions.length;
  const score = useMemo(
    () =>
      answers.reduce<number>(
        (acc, a, i) => (a === assessmentQuestions[i].correct ? acc + 1 : acc),
        0,
      ),
    [answers],
  );
  const progress = ((step + (done ? 1 : 0)) / total) * 100;

  const q = assessmentQuestions[step];
  const selected = answers[step];

  function pick(i: number) {
    if (revealed) return;
    const next = [...answers];
    next[step] = i;
    setAnswers(next);
    setRevealed(true);
  }

  function advance() {
    if (step + 1 < total) {
      setStep(step + 1);
      setRevealed(false);
    } else {
      setDone(true);
    }
  }

  function restart() {
    setStep(0);
    setAnswers(Array(total).fill(null));
    setRevealed(false);
    setDone(false);
  }

  if (done) {
    const badge = badgeFor(score, total);
    return (
      <section className="section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <div
              className={`mx-auto grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br ${badge.color} text-6xl shadow-warm`}
            >
              {badge.emoji}
            </div>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
              You scored {score}/{total}
            </h1>
            <div className="mt-2 text-lg font-semibold text-brand-700">{badge.label}</div>
            <p className="mt-4 text-ink-soft">
              {score === total
                ? "Flawless. You read dogs the way good trainers do."
                : score >= total - 1
                ? "Excellent — you know your stuff."
                : score >= 3
                ? "Solid foundation. A bit more practice and you're there."
                : "Just getting started — and that's exactly why PawFile exists."}
            </p>

            <div className="mt-8 grid gap-4 text-left">
              {assessmentQuestions.map((aq, i) => {
                const correct = answers[i] === aq.correct;
                return (
                  <div
                    key={aq.id}
                    className={`card p-5 ring-1 ${
                      correct ? "ring-emerald-100" : "ring-rose-100"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${correct ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                        {correct ? "✓" : "✕"}
                      </span>
                      <div>
                        <div className="text-sm font-bold">{aq.question}</div>
                        <div className="mt-1 text-xs text-ink-muted">
                          You picked: {answers[i] !== null ? aq.options[answers[i] as number] : "—"}
                        </div>
                        {!correct && (
                          <div className="mt-1 text-xs text-emerald-700">
                            Correct: {aq.options[aq.correct]}
                          </div>
                        )}
                        <p className="mt-2 text-sm text-ink-soft">{aq.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <button onClick={restart} className="btn-primary">Take it again</button>
              <Link href="/community/" className="btn-ghost">Explore the community →</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container-x">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <span className="chip mb-4">Knowledge assessment</span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              How well do you know your dog?
            </h1>
            <p className="mt-3 text-ink-soft">
              Five quick questions. No wrong answer is wasted — every one is a chance to learn.
            </p>
          </div>

          {/* progress */}
          <div className="mt-10">
            <div className="flex items-center justify-between text-xs font-semibold text-ink-muted">
              <span>Question {step + 1} of {total}</span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <div className="bar mt-2">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* question card */}
          <div className="mt-8 card p-6 sm:p-8">
            <div className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Question {step + 1}
            </div>
            <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">{q.question}</h2>

            <div className="mt-6 grid gap-3">
              {q.options.map((opt, i) => {
                const isSelected = selected === i;
                const isCorrect = i === q.correct;
                let cls = "border-ink/10 bg-cream hover:border-brand/40 hover:bg-brand-50/50";
                if (revealed) {
                  if (isCorrect) cls = "border-emerald-300 bg-emerald-50";
                  else if (isSelected) cls = "border-rose-300 bg-rose-50";
                  else cls = "border-ink/10 bg-cream opacity-60";
                } else if (isSelected) {
                  cls = "border-brand bg-brand-50";
                }
                return (
                  <button
                    key={i}
                    onClick={() => pick(i)}
                    disabled={revealed}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 px-4 py-4 text-left text-sm font-medium transition ${cls}`}
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-xs font-bold text-ink-soft ring-1 ring-ink/10">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {revealed && isCorrect && <span className="text-emerald-600">✓</span>}
                    {revealed && isSelected && !isCorrect && <span className="text-rose-600">✕</span>}
                  </button>
                );
              })}
            </div>

            {revealed && (
              <div className="mt-5 rounded-2xl bg-brand-50 p-4 text-sm text-ink-soft ring-1 ring-brand-100">
                <span className="font-bold text-brand-700">Why: </span>
                {q.explanation}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={advance}
                disabled={!revealed}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step + 1 === total ? "See my score →" : "Next question →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
