import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { config } from "@/data/config";

const FIGMA_URL =
  "https://www.figma.com/design/zKIdY25FxmTj5w4wCEH6lG/rootly-jury?node-id=1-57&t=TITO0vKof70YAhIf-1";

export const metadata = {
  title: "Rootly — Product Design Case Study | Akshatha Krishnapur",
  description:
    "A UI/UX design exploration for Rootly, with the Figma design and prototype by Akshatha Krishnapur.",
};

function CaseSection({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-4 border-t border-border/70 py-10 md:grid-cols-[150px_1fr] md:gap-10 md:py-14">
      <p className="font-mono text-sm text-primary">{number} / CASE STUDY</p>
      <div>
        <h2 className="mb-4 font-display text-2xl font-semibold md:text-3xl">{title}</h2>
        <div className="max-w-3xl space-y-4 text-base leading-7 text-muted-foreground">{children}</div>
      </div>
    </section>
  );
}

export default function RootlyCaseStudyPage() {
  const embedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(FIGMA_URL)}`;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-28 md:px-8 md:pt-36">
      <Link
        href="/#projects"
        className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft className="size-4" /> Back to selected work
      </Link>

      <header className="mb-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">
            Product design · UI/UX case study
          </p>
          <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">Rootly</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            A product design exploration for incident response, captured in a Figma design and prototype.
          </p>
        </div>
        <Link
          href={FIGMA_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-85"
        >
          Open Figma file <ArrowUpRight className="size-4" />
        </Link>
      </header>

      <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-2xl border border-border/70 bg-muted">
        <Image
          src="/assets/portfolio/rootly-cover.svg"
          alt="Rootly incident response product design study cover"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1152px"
          className="object-cover"
        />
      </div>

      <dl className="mb-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/70 bg-border sm:grid-cols-4">
        {[
          ["Project", "Rootly design exploration"],
          ["Role", "UI/UX design"],
          ["Tool", "Figma"],
          ["Deliverable", "Interface design & prototype"],
        ].map(([label, value]) => (
          <div key={label} className="bg-card/80 p-4 sm:p-5">
            <dt className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">{label}</dt>
            <dd className="text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <CaseSection number="01" title="Project overview">
        <p>
          This case study brings my Rootly interface work into a clear product-design story. The focus is on the design file and prototype, with the project context, design goals, and final work presented together.
        </p>
      </CaseSection>

      <CaseSection number="02" title="The design challenge">
        <p>
          Incident response interfaces need to make changing information easy to scan while teams coordinate under time pressure. The design challenge is to give the incident state, important updates, and next actions a clear visual order.
        </p>
      </CaseSection>

      <CaseSection number="03" title="Design goals">
        <ul className="list-disc space-y-2 pl-5">
          <li>Make the current incident state easy to recognize.</li>
          <li>Give updates and response information a consistent hierarchy.</li>
          <li>Keep key actions clear within a focused workspace.</li>
          <li>Use a visual system that supports quick scanning across the interface.</li>
        </ul>
      </CaseSection>

      <CaseSection number="04" title="Design process">
        <p>
          I organized the work around the response workspace: what needs attention first, how supporting details are grouped, and where actions should sit in the flow. I then carried that hierarchy through the interface and into the Figma prototype.
        </p>
        <p>
          The Figma file below is the source for the interface details. Open it to inspect the screens and prototype interactions directly.
        </p>
      </CaseSection>

      <CaseSection number="05" title="Final design">
        <p>
          The finished deliverable is a Figma interface design and prototype. The embedded file below makes the design available alongside the case study.
        </p>
        <Link
          href={FIGMA_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 font-medium text-foreground underline underline-offset-4"
        >
          View the Rootly design in Figma <ArrowUpRight className="size-4" />
        </Link>
      </CaseSection>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <p className="font-medium">Figma preview</p>
          <Link href={FIGMA_URL} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground underline underline-offset-4">
            Open in Figma
          </Link>
        </div>
        <iframe
          title="Rootly design file in Figma"
          src={embedUrl}
          className="h-[65vh] min-h-[420px] w-full bg-muted"
          allowFullScreen
          loading="lazy"
        />
      </div>

      <CaseSection number="06" title="Reflection">
        <p>
          Structuring the case study around context, goals, process, and the final design makes the work easier to review. The next iteration can build on the prototype with usability feedback and validation.
        </p>
      </CaseSection>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={config.social.behance} target="_blank" rel="noreferrer" className="rounded-full border border-border px-5 py-3 text-sm transition hover:bg-secondary">
          More visual work on Behance <ArrowUpRight className="ml-1 inline size-4" />
        </Link>
        <Link href={config.social.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-border px-5 py-3 text-sm transition hover:bg-secondary">
          Connect on LinkedIn <ArrowUpRight className="ml-1 inline size-4" />
        </Link>
      </div>
    </main>
  );
}
