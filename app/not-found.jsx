import { PillLink, TextLink } from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-32 pb-20">
      <div className="wrap text-center">
        <span className="slash">/404</span>
        <h1 className="text-[clamp(48px,7vw,96px)] leading-none">Page <em>not found.</em></h1>
        <p className="mx-auto mt-5 max-w-[420px] text-muted">The page you are looking for has moved or does not exist.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <PillLink href="/">Back to home</PillLink>
          <TextLink href="/contact/">Contact us</TextLink>
        </div>
      </div>
    </section>
  );
}
