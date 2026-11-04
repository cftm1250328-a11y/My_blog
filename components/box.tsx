/**
 * 文章のまとまりを囲む枠（黒い枠線・中は白・角は四角）。
 * 枠の太さや余白を変えたいときはここだけ直せば全ページに反映される。
 */
type BoxProps = React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article" | "li";
};

export function Box({ as: Tag = "div", className = "", children, ...rest }: BoxProps) {
  return (
    <Tag
      className={`border-2 border-box-border bg-box p-6 sm:p-8 ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
