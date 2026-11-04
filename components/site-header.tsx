import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site";
import { Container } from "./container";

/**
 * サイト共通ヘッダー。
 * 今はナビ項目が少ないので、スマホでもそのまま横並びで表示する。
 * 項目が増えたら、狭い画面用のメニューボタンをここに追加する想定。
 */
export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav aria-label="メインナビゲーション">
          <ul className="flex items-center gap-1 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
