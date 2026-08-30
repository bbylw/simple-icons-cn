import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

import { TOKEN_CLASS, tokenize, type CodeLang } from "../lib/highlight";

type CodeBlockProps = {
  code: string;
  lang: CodeLang;
  caption?: string;
  copyable?: boolean;
};

export function CodeBlock({
  code,
  lang,
  caption,
  copyable = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tokens = useMemo(() => tokenize(code, lang), [code, lang]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setFailed(false);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 非安全上下文或剪贴板被拦截时给出明确反馈
      setFailed(true);
      timer.current = window.setTimeout(() => setFailed(false), 2600);
    }
  }, [code]);

  return (
    <figure className="min-w-0 overflow-hidden rounded-card border border-line bg-surface">
      {caption || copyable ? (
        <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
          <span className="font-mono text-xs text-muted">
            {caption ?? lang}
          </span>
          {copyable ? (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted transition-all hover:bg-sunken hover:text-ink active:scale-95"
            >
              {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
              {copied ? "已复制" : failed ? "复制失败" : "复制"}
            </button>
          ) : null}
        </figcaption>
      ) : null}

      <pre className="overflow-x-auto px-4 py-3.5 text-[13px] leading-[1.7]">
        <code className="font-mono">
          {tokens.map((token, index) => (
            <span key={index} className={TOKEN_CLASS[token.kind]}>
              {token.text}
            </span>
          ))}
        </code>
      </pre>

      {failed ? (
        <p className="border-t border-line px-4 py-2 text-xs text-accent">
          浏览器阻止了剪贴板写入，请手动选中代码复制。
        </p>
      ) : null}
    </figure>
  );
}
