/**
 * ページ幅と左右の余白を揃えるためのラッパー。
 * 余白は画面幅に応じて広がる（スマホ 16px → PC 32px）。
 */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
