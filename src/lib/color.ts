const clamp = (value: number) => Math.min(255, Math.max(0, Math.round(value)));

export type Rgb = { r: number; g: number; b: number };

function hexToRgb(hex: string): Rgb {
  let value = hex.replace("#", "").trim();
  if (value.length === 3 || value.length === 4) {
    value = value
      .split("")
      .map((char) => char + char)
      .join("");
  }
  if (value.length === 8) value = value.slice(0, 6);
  if (value.length !== 6 || /[^0-9a-fA-F]/.test(value)) {
    return { r: 128, g: 128, b: 128 };
  }
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

const channelLuminance = (channel: number) => {
  const ratio = channel / 255;
  return ratio <= 0.03928 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4;
};

/** WCAG 相对亮度，用于判断品牌色在当前主题下是否还看得清 */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

function rgbToHex({ r, g, b }: Rgb): string {
  return `#${[r, g, b].map((v) => clamp(v).toString(16).padStart(2, "0")).join("")}`;
}

function mix(a: Rgb, b: Rgb, amount: number): Rgb {
  return {
    r: a.r + (b.r - a.r) * amount,
    g: a.g + (b.g - a.g) * amount,
    b: a.b + (b.b - a.b) * amount,
  };
}

/**
 * 品牌色在深色背景上可能几乎不可见（例如 GitHub 的 #181717）。
 * 这里把过暗或过亮的品牌色朝中性色拉近，保证图标在两种主题下都清晰。
 */
export function readableBrandColor(hex: string, theme: "light" | "dark"): string {
  const luminance = relativeLuminance(hex);
  const base = hexToRgb(hex);

  if (theme === "dark") {
    if (luminance >= 0.18) return rgbToHex(base);
    const target = { r: 255, g: 255, b: 255 };
    const amount = Math.min(0.85, (0.18 - luminance) * 2.6 + 0.28);
    return rgbToHex(mix(base, target, amount));
  }

  if (luminance <= 0.72) return rgbToHex(base);
  const target = { r: 24, g: 24, b: 27 };
  const amount = Math.min(0.7, (luminance - 0.72) * 2.2 + 0.2);
  return rgbToHex(mix(base, target, amount));
}
