import { ICONS } from "../lib/icons.generated";
import { readableBrandColor } from "../lib/color";
import { useTheme } from "../lib/theme";

type BrandIconProps = {
  slug: string;
  size?: number;
  /** 使用品牌本色；过暗或过亮时会自动朝中性色拉近 */
  brand?: boolean;
  title?: string;
  className?: string;
};

export function BrandIcon({ slug, size = 24, brand = false, title, className }: BrandIconProps) {
  const { theme } = useTheme();
  const icon = ICONS[slug];

  if (!icon) return null;

  const fill = brand ? readableBrandColor(icon.hex, theme) : "currentColor";

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox={icon.viewBox}
      fill={fill}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path d={icon.path} />
    </svg>
  );
}
