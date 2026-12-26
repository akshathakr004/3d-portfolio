import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiArtstation, SiBehance, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import InteractiveRating from "@/components/interactive-rating";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const profiles = [
  { label: "LinkedIn", href: config.social.linkedin, icon: SiLinkedin, note: "Professional profile" },
  { label: "Behance", href: config.social.behance, icon: SiBehance, note: "Design and visual projects" },
  { label: "ArtStation", href: config.social.artstation, icon: SiArtstation, note: "Character art and illustration" },
];

export default function ContactSection() {
  return (
    <SectionWrapper id="contact" className="mx-auto min-h-[70vh] max-w-7xl px-4 py-24">
      <SectionHeader
        id="contact"
        title={<>LET&apos;S WORK <br />TOGETHER</>}
        desc="For opportunities and collaborations, find me here."
        className="mb-12"
      />
      <InteractiveRating />
      <div className="grid gap-4 md:grid-cols-3">
        {profiles.map(({ label, href, icon: Icon, note }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card/70 p-6 transition hover:-translate-y-1 hover:border-primary/50"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-secondary">
              <Icon size={24} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-lg font-semibold">{label}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{note}</span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
          </Link>
        ))}
      </div>
    </SectionWrapper>
  );
}
