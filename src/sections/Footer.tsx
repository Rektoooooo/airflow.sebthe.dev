import { Container } from "../components/layout";
import { Logo } from "../components/Logo";

export function Footer() {
  return (
    <footer className="py-14 sm:py-16">
      <Container>
        <div className="flex flex-col gap-6 border-t border-black/8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <div className="text-sm text-muted-foreground/80 sm:text-right">
            <p>© 2026 Sebastián Kučera</p>
            <p>Payments handled by Polar</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
