import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";

const steps = [
  { title: "Agree the scope", desc: "One model version and one condition, confirmed in writing." },
  { title: "Run the cases", desc: "You receive a file of 2,600 short synthetic cases, run them through your model and send back the answers." },
  { title: "Get the report", desc: "A plain-English verdict, a result for every check, and a breakdown by patient group." },
  { title: "Re-test", desc: "One re-run on the same condition within 30 days is included." },
];

const included = [
  "200 synthetic patients, each written seven ways",
  "Accuracy plus seven stress-test axes",
  "Signed and timestamped report",
  "One re-test within 30 days",
];

export function Offer() {
  return (
    <section id="evaluation" className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-[1fr_24rem] gap-12 lg:gap-16 items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">How an evaluation works</h2>
            <p className="text-lg text-muted-foreground mb-10">There is nothing to integrate, and you never send patient data.</p>
            <ol className="space-y-8">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <div className="shrink-0 w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center font-mono font-bold">{i + 1}</div>
                  <div>
                    <h3 className="font-bold text-lg">{s.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mt-1">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Reveal className="bg-card border border-primary/30 rounded-xl p-8 shadow-sm">
            <h3 className="font-bold text-lg">Independent stress-test report</h3>
            <p className="mt-4 text-4xl font-bold tracking-tight">From $3,500</p>
            <p className="mt-1 text-sm text-muted-foreground">Per model and condition. Half up front, half before delivery.</p>
            <ul className="mt-6 space-y-3 text-sm">
              {included.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-1.5 w-2 h-2 shrink-0 rounded-full bg-primary"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button size="lg" className="mt-8 w-full h-12 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <a href="/request.html">Request a stress test</a>
            </Button>
            <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
              The test itself is free and open source. You are paying for an outside party to run it and stand behind the record.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
