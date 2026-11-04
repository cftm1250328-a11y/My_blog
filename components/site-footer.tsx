import { siteConfig } from "@/lib/site";
import { Container } from "./container";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="py-8 text-sm text-muted">
        © {new Date().getFullYear()} {siteConfig.name}
      </Container>
    </footer>
  );
}
