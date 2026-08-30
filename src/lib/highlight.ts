export type CodeLang = "html" | "js" | "php" | "shell";

export type Token = { text: string; kind: "plain" | "comment" | "str" | "keyword" | "tag" };

const KEYWORDS =
  "\\b(?:import|from|const|let|return|new|echo|require|install|composer|npm|function|class)\\b";

const PATTERNS: Record<CodeLang, RegExp> = {
  html: new RegExp(
    `(<!--[\\s\\S]*?-->)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(<\\/?[a-zA-Z][\\w-]*|\\/?>)`,
    "g",
  ),
  js: new RegExp(
    `(\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(${KEYWORDS})`,
    "g",
  ),
  php: new RegExp(
    `(\\/\\/[^\\n]*|#[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(${KEYWORDS})`,
    "g",
  ),
  shell: new RegExp(`(#[^\\n]*)|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(${KEYWORDS})`, "g"),
};

/**
 * 极简着色器：只区分注释、字符串、关键字与标签。
 * 引入完整语法高亮库会为几段示例代码增加上百 KB，这里不值得。
 */
export function tokenize(code: string, lang: CodeLang): Token[] {
  const pattern = PATTERNS[lang];
  const tokens: Token[] = [];
  let lastIndex = 0;

  pattern.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ text: code.slice(lastIndex, match.index), kind: "plain" });
    }
    const kind: Token["kind"] = match[1]
      ? "comment"
      : match[2]
        ? "str"
        : lang === "html"
          ? "tag"
          : "keyword";
    tokens.push({ text: match[0], kind });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < code.length) {
    tokens.push({ text: code.slice(lastIndex), kind: "plain" });
  }

  return tokens;
}

export const TOKEN_CLASS: Record<Token["kind"], string> = {
  plain: "",
  comment: "tok-comment",
  str: "tok-str",
  keyword: "text-accent",
  tag: "tok-tag",
};
