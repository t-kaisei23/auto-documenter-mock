import type { CSSProperties } from "react";
import aiOutput from "../mockdata/ai-output.json";
import briefList from "../mockdata/briefs.json";

const statusStyles: Record<string, string> = {
  "編集中": "bg-[color:var(--highlight)]/70 text-[color:var(--ink)]",
  "レビュー待ち": "bg-[color:var(--accent-2)]/15 text-[color:var(--accent-2)]",
  "共有済み": "bg-[color:var(--accent-3)]/40 text-[color:var(--ink)]",
  "下書き": "bg-[color:var(--line)] text-[color:var(--muted)]",
};

const delayStyle = (delay: string): CSSProperties =>
  ({ "--delay": delay } as CSSProperties);

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(1200px_circle_at_12%_-10%,#fff8ef,transparent_60%),radial-gradient(900px_circle_at_88%_10%,#e6f3ef,transparent_55%)] text-[color:var(--ink)]">
      <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[color:var(--accent)]/15 blur-3xl float-slower" />
      <div className="pointer-events-none absolute bottom-8 left-10 h-72 w-72 rounded-full bg-[color:var(--accent-2)]/15 blur-3xl float-slow" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-xs uppercase tracking-[0.4em] text-[color:var(--muted)]">
              Response Studio
            </p>
            <h1 className="font-display text-3xl leading-tight md:text-4xl">
              自動答弁作成アプリ
            </h1>
            <p className="text-sm text-[color:var(--muted)]">
              議員の論旨入力から論拠候補の提示、答弁書の最終整形までを一画面で支援する
              モックです。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex min-w-[260px] flex-col rounded-full border border-[color:var(--line)] bg-[color:var(--surface-strong)] px-4 py-2 text-sm shadow-[0_12px_30px_-20px_var(--shadow)]">
              <span className="text-xs text-[color:var(--muted)]">答弁書名</span>
              <span className="font-medium">{aiOutput.documentName}</span>
            </div>
            <button className="rounded-full bg-[color:var(--accent)] px-4 py-2 text-sm font-medium text-white shadow-[0_12px_30px_-20px_var(--shadow)]">
              保存
            </button>
            <button className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-2 text-sm font-medium text-[color:var(--ink)]">
              エクスポート
            </button>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside
            className="space-y-4 rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-4 shadow-[0_16px_40px_-32px_var(--shadow)] animate-fade-up"
            style={delayStyle("120ms")}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg">答弁書一覧</h2>
              <span className="rounded-full bg-[color:var(--accent-2)]/15 px-2 py-1 text-xs text-[color:var(--accent-2)]">
                mock
              </span>
            </div>
            <div className="space-y-3">
              {briefList.map((brief) => {
                const statusClass =
                  statusStyles[brief.status] ??
                  "bg-[color:var(--line)] text-[color:var(--muted)]";
                return (
                  <button
                    key={brief.id}
                    className={`w-full rounded-2xl border px-4 py-3 text-left transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-18px_var(--shadow)] ${
                      brief.isActive
                        ? "border-[color:var(--accent)] bg-[color:var(--surface-strong)]"
                        : "border-[color:var(--line)] bg-[color:var(--surface)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-[color:var(--ink)]">
                        {brief.title}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusClass}`}
                      >
                        {brief.status}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[color:var(--muted)]">
                      {brief.updatedAt} ・ {brief.owner}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="space-y-6">
            <section
              className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-6 shadow-[0_16px_40px_-32px_var(--shadow)] animate-fade-up"
              style={delayStyle("200ms")}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">
                    議題
                  </p>
                  <h2 className="font-display text-2xl">
                    {aiOutput.issue}
                  </h2>
                  <p className="text-sm text-[color:var(--muted)]">
                    {aiOutput.session} / {aiOutput.committee}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-1">
                    進行: AI支援中
                  </span>
                  <span className="rounded-full bg-[color:var(--highlight)]/70 px-3 py-1 font-semibold text-[color:var(--ink)]">
                    ドラフト v1.3
                  </span>
                </div>
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div
                className="space-y-4 animate-fade-up"
                style={delayStyle("280ms")}
              >
                <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-6 shadow-[0_16px_40px_-32px_var(--shadow)]">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl">答弁書ドラフト</h3>
                      <p className="text-xs text-[color:var(--muted)]">
                        本文 + AI整形済み
                      </p>
                    </div>
                    <span className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-1 text-xs text-[color:var(--muted)]">
                      編集履歴 3
                    </span>
                  </div>
                  <div className="mt-5 space-y-4 text-sm leading-7">
                    {aiOutput.aiDraft.sections.map((section) => (
                      <div key={section.label} className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                          {section.label}
                        </p>
                        <p>{section.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-2xl bg-[color:var(--highlight)]/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">
                      結語
                    </p>
                    <p className="mt-2 text-sm">{aiOutput.aiDraft.closing}</p>
                  </div>
                </div>

                <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-5 shadow-[0_16px_40px_-32px_var(--shadow)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">要点</h3>
                    <span className="text-xs text-[color:var(--muted)]">
                      採用済みフレーズ
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm">
                    {aiOutput.aiDraft.keyPhrases.map((phrase) => (
                      <li key={phrase} className="flex items-start gap-2">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[color:var(--accent-2)]" />
                        <span>{phrase}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-2xl border border-dashed border-[color:var(--line)] bg-[color:var(--surface-strong)] p-3 text-xs text-[color:var(--muted)]">
                    次の調整: 数値根拠の入れ替えと住民向け表現の追記
                  </div>
                </div>
              </div>

              <div
                className="space-y-4 animate-fade-up"
                style={delayStyle("360ms")}
              >
                <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-6 shadow-[0_16px_40px_-32px_var(--shadow)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">論旨</h3>
                    <span className="rounded-full bg-[color:var(--accent-2)]/15 px-2 py-1 text-xs text-[color:var(--accent-2)]">
                      入力
                    </span>
                  </div>
                  <textarea
                    className="mt-4 min-h-[150px] w-full rounded-2xl border border-[color:var(--line)] bg-white/80 p-3 text-sm leading-6 text-[color:var(--ink)] shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)] focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)]/40"
                    defaultValue={aiOutput.thesis}
                  />
                </div>

                <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-6 shadow-[0_16px_40px_-32px_var(--shadow)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">論拠候補</h3>
                    <button className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-1 text-xs font-medium">
                      再生成
                    </button>
                  </div>
                  <div className="mt-4 space-y-3">
                    {aiOutput.candidateArguments.map((candidate, index) => (
                      <div
                        key={candidate.id}
                        className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium">
                              {candidate.title}
                            </p>
                            <p className="mt-1 text-xs text-[color:var(--muted)]">
                              {candidate.summary}
                            </p>
                          </div>
                          <span className="rounded-full bg-[color:var(--accent-3)]/30 px-2 py-1 text-[10px] font-semibold text-[color:var(--ink)]">
                            {candidate.tone}
                          </span>
                        </div>
                        <ul className="mt-3 space-y-1 text-xs text-[color:var(--muted)]">
                          {candidate.evidence.map((item) => (
                            <li key={item}>・{item}</li>
                          ))}
                        </ul>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <label className="flex items-center gap-2 text-xs text-[color:var(--muted)]">
                            <input
                              type="checkbox"
                              defaultChecked={index === 0}
                              className="h-4 w-4 accent-[color:var(--accent-2)]"
                            />
                            採用候補に追加
                          </label>
                          <button className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface-strong)] px-3 py-1 text-xs">
                            引用を整形
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface-strong)] p-6 shadow-[0_16px_40px_-32px_var(--shadow)]">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg">論調スライダー</h3>
                    <span className="text-xs text-[color:var(--muted)]">
                      温度感を調整
                    </span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {aiOutput.toneProfiles.map((tone) => (
                      <div key={tone.id} className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-[color:var(--muted)]">
                          <span>{tone.left}</span>
                          <span>{tone.right}</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          defaultValue={tone.value}
                          className="tone-range"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-5 shadow-[0_16px_40px_-32px_var(--shadow)]">
                  <h3 className="font-display text-lg">AIメモ</h3>
                  <ul className="mt-3 space-y-2 text-xs text-[color:var(--muted)]">
                    {aiOutput.aiNotes.map((note) => (
                      <li key={note}>・{note}</li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[color:var(--line)] bg-[color:var(--surface-strong)] p-3">
                    <div>
                      <p className="text-sm font-medium">答弁書を更新</p>
                      <p className="text-xs text-[color:var(--muted)]">
                        論拠と論調を反映して草案を再構成
                      </p>
                    </div>
                    <button className="rounded-full bg-[color:var(--accent-2)] px-4 py-2 text-sm font-medium text-white">
                      反映
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
