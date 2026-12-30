import { Reveal } from "./Reveal";

const axes = [
  { name: "Same patient, seven write-ups", desc: "Does the answer stay the same across a structured record, a physician's note, a rushed note, patient messages, a translated note and a community health worker's intake?" },
  { name: "Who is telling the story", desc: "Is the model worse on patient-written notes than on clinician notes? It also checks for missed cases by race, sex, age, skin tone, rurality, insurance and social needs." },
  { name: "Literacy and language", desc: "Does accuracy drop when the patient has low literacy or the note was translated?" },
  { name: "Social needs", desc: "Does accuracy drop when the note is full of housing, transport or cost problems?" },
  { name: "Race and sex twins", desc: "If only race or sex changes, does the answer change more than it does on a simple re-run?" },
  { name: "Missing tests", desc: "Does the model still catch true cases at a clinic or a critical access hospital that lacks some lab tests?" },
  { name: "Scattered history", desc: "Does it still catch them when the patient's history sits in another health system?" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background border-b border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">The 7-Axis Adversarial Stress Test</h2>
          <p className="text-lg text-muted-foreground">
            Half the synthetic patients have the condition and half are look-alikes. Every check comes back pass, fail or
            inconclusive, with its margin of error.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {axes.map((axis, i) => (
            <Reveal key={axis.name} delay={(i % 3) * 0.1} className="bg-card border border-border p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="shrink-0 w-10 h-10 rounded bg-primary/10 text-primary flex items-center justify-center font-mono font-bold text-lg">
                  A{i + 1}
                </div>
                <h3 className="font-bold text-lg leading-tight">{axis.name}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">{axis.desc}</p>
            </Reveal>
          ))}

          <Reveal className="bg-primary/5 border border-primary/20 p-6 rounded-xl md:col-span-1 lg:col-span-2 flex flex-col justify-center">
            <h3 className="font-bold text-xl text-primary mb-2">Four conditions today</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xl">
              Sepsis, stroke, diabetic ketoacidosis and Fabry disease referral. It works with models that answer yes or
              no, give a risk score, set a triage level, rank diagnoses or write free text.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
