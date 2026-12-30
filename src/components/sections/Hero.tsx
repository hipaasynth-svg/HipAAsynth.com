import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "7", label: "Write-ups per patient" },
  { value: "7", label: "Test axes" },
  { value: "4", label: "Conditions" },
  { value: "0", label: "Real patient records" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background pt-32 pb-20 lg:pt-44 lg:pb-28 border-b border-border">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs sm:text-sm font-medium text-accent mb-8 font-mono">
              INDEPENDENT CLINICAL AI STRESS TESTING
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl mb-6">
              Find the patients <br className="hidden md:block" />
              <span className="text-primary">your AI misses.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground leading-relaxed font-medium">
              HipAAsynth gives your model the same synthetic patient written seven ways, from a physician's note to a
              patient with low literacy, and shows where the answer changes. No patient data. No access to your model.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto text-base h-14 px-8 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
                <a href="/request.html">Request a stress test</a>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-14 px-8 font-semibold" asChild>
                <a href="/sample-report.pdf">See a sample report (PDF)</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border pt-8 text-left"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-foreground font-mono">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1 font-semibold uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
