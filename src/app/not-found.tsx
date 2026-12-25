import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CheckerStrip } from "@/components/ui/Decorations";

export default function NotFound() {
  return (
    <section className="racing-grid relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-0 h-[140%] w-32 -skew-x-[18deg] bg-red sm:right-20 sm:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-16 top-0 hidden h-[140%] w-5 -skew-x-[18deg] bg-yellow sm:block sm:right-64"
      />
      <Container className="relative flex flex-col items-center py-20 text-center sm:py-28">
        <p className="text-eyebrow text-yellow">Error 404</p>
        <p className="text-display-xl mt-4 text-yellow">404</p>
        <h1 className="text-h2 mt-4 text-white">
          Looks like we went off track.
        </h1>
        <p className="text-lead mt-4 max-w-xl text-muted">
          The page you were looking for is not here. Let&apos;s get you back to
          the pit lane.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Button href="/" variant="primary" size="lg">
            Back to home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact the team
          </Button>
        </div>
      </Container>
      <CheckerStrip />
    </section>
  );
}
