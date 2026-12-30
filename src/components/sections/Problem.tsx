import { Reveal } from "./Reveal";

const missing = [
  "Rural patients",
  "Tribal communities",
  "Uninsured patients",
  "Patients with limited English",
  "Patients with low health literacy",
];

export function Problem() {
  return (
    <section id="problem" className="py-24 bg-muted/30 border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">One accuracy score hides who gets missed</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Clinical AI is often checked on records from large academic hospitals. A model can score well there and
                still fail a patient who describes sepsis in plain words at a small rural clinic.
              </p>
              <p>
                In a 2026{" "}
                <a
                  href="https://www.nature.com/articles/s41591-026-04297-7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4"
                >
                  Nature Medicine stress test
                </a>
                , ChatGPT Health under-triaged more than half of the cases physicians judged to be emergencies.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="bg-card border border-border rounded-xl p-8 shadow-sm">
            <h3 className="font-mono text-sm font-bold text-accent mb-6 tracking-widest uppercase">Often thin in test data</h3>
            <ul className="space-y-4 font-mono text-sm">
              {missing.map((m) => (
                <li key={m} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-destructive"></div>
                  <span className="text-foreground">{m}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm font-medium text-foreground leading-relaxed">
                HipAAsynth builds synthetic patients from these groups, so you can look for failures before a real
                patient finds them.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16 bg-primary/5 border border-primary/20 rounded-xl p-6 md:p-8">
          <h3 className="font-bold text-xl text-primary mb-2">Selling to California hospitals?</h3>
          <p className="text-muted-foreground leading-relaxed max-w-4xl">
            SB 503 takes effect January 1, 2027. Developers of clinical decision support systems with a known or
            foreseeable risk of bias must give hospitals documentation that includes performance and bias evaluation. A
            stress-test report can support that part. The law does not require outside testing, and a report does not
            make a product compliant.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
