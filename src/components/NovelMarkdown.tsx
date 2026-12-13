import type { ReactNode } from "react";

interface NovelMarkdownProps {
  content: string;
  variant?: "prose" | "summary";
}

type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "blockquote"; lines: string[] }
  | { type: "hr" };

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null = null;
  let keyIndex = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    keyIndex += 1;

    if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push(
        <strong key={`b-${keyIndex}`} className="font-bold text-white">
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      nodes.push(
        <em key={`i-${keyIndex}`} className="italic text-slate-200">
          {token.slice(1, -1)}
        </em>,
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push(
        <code
          key={`c-${keyIndex}`}
          className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[0.9em] text-cyan-200"
        >
          {token.slice(1, -1)}
        </code>,
      );
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function parseBlocks(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  let sectionIndex = 0;
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed === "---") {
      blocks.push({ type: "hr" });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push({ type: "h2", text: trimmed.slice(3).trim() });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("### ")) {
      sectionIndex += 1;
      blocks.push({
        type: "h3",
        text: trimmed.slice(4).trim(),
        id: `section-${sectionIndex}`,
      });
      i += 1;
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2).trim());
        i += 1;
      }
      blocks.push({ type: "blockquote", lines: quoteLines });
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    // Collect contiguous paragraph lines until a blank line or structural block
    const paragraphLines: string[] = [trimmed];
    i += 1;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        next === "---" ||
        next.startsWith("## ") ||
        next.startsWith("### ") ||
        next.startsWith("> ") ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next)
      ) {
        break;
      }
      paragraphLines.push(next);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: paragraphLines.join("") });
  }

  return blocks;
}

export function NovelMarkdown({
  content,
  variant = "prose",
}: NovelMarkdownProps) {
  const blocks = parseBlocks(content);
  const isProse = variant === "prose";

  return (
    <div className={isProse ? "space-y-5" : "space-y-4"}>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={`h2-${index}`}
              className="mt-8 text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
              {renderInline(block.text)}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3
              key={block.id}
              id={block.id}
              className={
                isProse
                  ? "scroll-mt-24 pt-6 pb-1 text-lg font-extrabold tracking-tight text-cyan-200 border-b border-slate-800/90 sm:text-xl"
                  : "pt-2 text-base font-bold text-cyan-200"
              }
            >
              {renderInline(block.text)}
            </h3>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={`bq-${index}`}
              className="rounded-r-xl border-l-2 border-[#FF6B00] bg-slate-950/60 px-4 py-3 text-slate-300"
            >
              {block.lines.map((line, lineIdx) => (
                <p key={lineIdx} className="leading-relaxed">
                  {renderInline(line)}
                </p>
              ))}
            </blockquote>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={`ul-${index}`}
              className="list-disc space-y-2 pl-6 text-slate-300 marker:text-[#00E5FF]"
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-relaxed">
                  {renderInline(item)}
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "ol") {
          return (
            <ol
              key={`ol-${index}`}
              className="list-decimal space-y-2 pl-6 text-slate-200 marker:font-mono marker:font-bold marker:text-[#FF6B00]"
            >
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="leading-[1.9]">
                  {renderInline(item)}
                </li>
              ))}
            </ol>
          );
        }

        if (block.type === "hr") {
          return (
            <div
              key={`hr-${index}`}
              className="my-6 h-px w-full bg-slate-800/80"
              aria-hidden="true"
            />
          );
        }

        return (
          <p
            key={`p-${index}`}
            className={
              isProse
                ? "leading-[1.95] text-slate-200/95 tracking-[0.01em]"
                : "text-sm leading-relaxed text-slate-300 sm:text-base"
            }
          >
            {renderInline(block.text)}
          </p>
        );
      })}
    </div>
  );
}
