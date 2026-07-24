import type { ReactNode } from "react";

type Token = { t: string; c?: string };
export type CodeLine = Token[];

const colors: Record<string, string> = {
  kw: "text-[#b78bff]", // keyword
  fn: "text-[#7fd0ff]", // function / method
  str: "text-[#ff9b7b]", // string
  cmt: "text-[#6b7a99]", // comment
  var: "text-[#e3e8ff]", // identifier
  punc: "text-[#9aa5c4]",
};

/**
 * Dark editor mock (monospace, purple/orange syntax) used in the developer /
 * platform sections. `filename` renders a small tab; `lines` is pre-tokenised.
 */
export default function CodeBlock({
  filename,
  lines,
  className = "",
  footer,
}: {
  filename?: string;
  lines: CodeLine[];
  className?: string;
  footer?: ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-white/10 bg-[#0a0f2c] font-mono text-[13px] leading-6 shadow-pop ${className}`}
    >
      {filename && (
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-2 rounded bg-white/10 px-2 py-0.5 text-[12px] text-white/70">{filename}</span>
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-4">
        <code>
          {lines.map((line, i) => (
            <div key={i} className="flex gap-4">
              <span className="select-none text-white/20">{String(i + 1).padStart(2, " ")}</span>
              <span className="whitespace-pre">
                {line.map((tok, j) => (
                  <span key={j} className={tok.c ? colors[tok.c] : "text-white/85"}>
                    {tok.t}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </code>
      </pre>
      {footer}
    </div>
  );
}
