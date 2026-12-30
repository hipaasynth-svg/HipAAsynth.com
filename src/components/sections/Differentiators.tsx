import { Reveal } from "./Reveal";

const reasons = [
  { label: "Independent", detail: "HipAAsynth does not build clinical AI or sell fixes for the models it tests." },
  { label: "Repeatable", detail: "The same seed always creates the same patients, so anyone can rebuild the test." },
  { label: "Private", detail: "Patients are generated from published statistics. No real records go in or come out." },
  { label: "Checkable", detail: "Each report carries a digital fingerprint of its data, and paid reports add a signature and timestamp. The open-source tool checks them." },
];

const limits = [
  "It is not a certification, a regulatory submission or legal advice.",
  "It does not measure real-world accuracy. You still need to validate on real patients.",
  "The look-alike cases were written from published ranges and are waiting for clinician review.",
];

export function Differentiators() {
  return (
    <section id="why" className="py-24 bg-muted/30 border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-12 text-center">What you can rely on, and what you can't</h2>
        <div className="grid lg:grid-cols-[3fr_2fr] gap-6 max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6">
            {reasons.map((r, i) => (
              <Reveal key={r.label} delay={(i % 2) * 0.08} className="bg-card border border-border rounded-xl p-7">
                <h3 className="font-bold text-xl text-foreground mb-3">{r.label}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{r.detail}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="bg-foreground text-background rounded-xl p-8">
            <h3 className="font-bold text-xl mb-5">The limits</h3>
            <ul className="space-y-5">
              {limits.map((l) => (
                <li key={l} className="text-background/80 leading-relaxed">{l}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
