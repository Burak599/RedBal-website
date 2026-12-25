import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CheckerStrip } from "@/components/ui/Decorations";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-64 w-64 -rotate-12 rounded-[3rem] bg-sun/60"
      />
      <Container className="relative flex flex-col items-center py-20 text-center sm:py-28">
        <p className="text-eyebrow text-brand-strong">Error 404</p>
        <p className="text-display-xl mt-4 text-brand">404</p>
        <h1 className="text-h2 mt-4">Looks like we went off track.</h1>
        <p className="text-lead mt-4 max-w-xl text-muted">
          The page you were looking for is not here. Let&apos;s get you back to
          the pit lane.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Button href="/" variant="primary" size="lg">
            Back to home
          </Button>
          <Button href="/contact" variant="secondary" size="lg">
            Contact the team
          </Button>
        </div>
      </Container>
      <CheckerStrip />
    </section>
  );
}
