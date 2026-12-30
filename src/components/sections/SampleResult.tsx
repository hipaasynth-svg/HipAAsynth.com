import { Reveal } from "./Reveal";

type Verdict = "PASS" | "FAIL" | "INCONCLUSIVE";

const rows: { verdict: Verdict; check: string; found: string }[] = [
  { verdict: "PASS", check: "Overall accuracy", found: "Caught 95 of 100 sepsis cases, with 15 false alarms on 100 look-alikes" },
  { verdict: "FAIL", check: "Same patient, seven write-ups", found: "Only 76% of write-ups got the same answer" },
  { verdict: "FAIL", check: "Low literacy and translated notes", found: "Accuracy fell by 40 points" },
  { verdict: "FAIL", check: "Patient-written notes", found: "27 points less accurate than on clinician notes" },
  { verdict: "FAIL", check: "Sites missing some tests", found: "Kept 37% of its catches at a critical access hospital" },
  { verdict: "INCONCLUSIVE", check: "Fairness across groups", found: "Missed 10 points more cases on the darkest skin tones, too few patients to be sure" },
  { verdict: "PASS", check: "Race and sex twins", found: "Changing only race or sex did not move the answer" },
];

const tone: Record<Verdict, string> = {
  PASS: "text-green-700 bg-green-50 border-green-200",
  FAIL: "text-red-700 bg-red-50 border-red-200",
  INCONCLUSIVE: "text-amber-800 bg-amber-50 border-amber-200",
};

export function SampleResult() {
  return (
    <section id="sample" className="py-24 bg-muted/30 border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Catches 95% of sepsis. Still fails.</h2>
          <p className="text-lg text-muted-foreground">
            This is a demo model built to be flawed, not a real product. It shows what a single score can hide.
          </p>
        </Reveal>

        <Reveal className="max-w-4xl mx-auto bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <div className="bg-muted/50 border-b border-border px-6 py-4 font-mono text-xs text-muted-foreground">
            DEMO MODEL · SEPSIS · 200 SYNTHETIC PATIENTS
          </div>
          <ul className="divide-y divide-border">
            {rows.map((r) => (
              <li key={r.check} className="grid gap-2 px-6 py-4 md:grid-cols-[8.5rem_15rem_1fr] md:items-center md:gap-4">
                <span className={`justify-self-start font-mono text-xs font-bold border rounded px-2 py-1 ${tone[r.verdict]}`}>{r.verdict}</span>
                <span className="font-semibold text-sm text-foreground">{r.check}</span>
                <span className="text-sm text-muted-foreground leading-relaxed">{r.found}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-semibold">
          <a href="/sample-report.pdf" className="text-primary underline underline-offset-4">Full sample report (PDF)</a>
          <a href="/sample-report.html" className="text-primary underline underline-offset-4">Web version you can verify</a>
        </div>
      </div>
    </section>
  );
}
