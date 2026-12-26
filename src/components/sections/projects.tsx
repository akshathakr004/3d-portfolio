import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const featured = [
  {
    title: "Rootly",
    category: "UI/UX case study",
    summary: "An incident response product design exploration, documented in Figma.",
    image: "/assets/portfolio/rootly-cover.svg",
    alt: "Original Rootly case study cover artwork",
    href: "/projects/rootly",
    label: "Read case study",
  },
  {
    title: "Demon Blob Cursor Pack",
    category: "Pixel art · Motion",
    summary: "A playful animated cursor concept and character pack.",
    image: "/assets/portfolio/demon-blob-cursor-pack.png",
    alt: "Demon Blob animated pixel cursor pack cover",
    href: config.social.behance,
    label: "View on Behance",
  },
  {
    title: "The Glow of Reminiscence",
    category: "Book cover design",
    summary: "A cover design for a book by Dr. Anantha Kamath.",
    image: "/assets/portfolio/book-cover-glow-of-reminiscence.jpg",
    alt: "The Glow of Reminiscence book cover designed by Akshatha Krishnapur",
    href: config.social.behance,
    label: "View on Behance",
  },
  {
    title: "Character illustration",
    category: "Digital art",
    summary: "Character studies, line work, and finished color pieces.",
    image: "/assets/portfolio/art-0073.jpg",
    alt: "Finished character illustration in teal and magenta",
    href: config.social.artstation,
    label: "View on ArtStation",
  },
];

const artwork = [
  { src: "art-0054.jpg", alt: "Masked character line art" },
  { src: "art-0055.jpg", alt: "Finished character illustration" },
  { src: "art-0058.jpg", alt: "Character line art study" },
  { src: "art-0060.jpg", alt: "Character line art study" },
  { src: "art-0061.jpg", alt: "Finished character illustration" },
  { src: "art-0062.jpg", alt: "Horned character line art" },
  { src: "art-0063.jpg", alt: "Finished purple character illustration" },
  { src: "art-0064.jpg", alt: "Character line art study" },
  { src: "art-0065.jpg", alt: "Finished cyan character illustration" },
  { src: "art-0068.jpg", alt: "Masked character line art" },
  { src: "art-0071.jpg", alt: "Character line art study" },
  { src: "art-0073.jpg", alt: "Finished character illustration" },
];

export default function ProjectsSection() {
  return (
    <>
      <SectionWrapper id="projects" className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader
          id="projects"
          title="Selected work"
          desc="Product design, illustration, and visual experiments."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/70 transition duration-300 hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {project.category}
                </p>
                <h3 className="font-display text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {project.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
                  {project.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper id="artwork" className="mx-auto max-w-7xl px-4 py-24">
        <SectionHeader
          id="artwork"
          title="Line art & finished pieces"
          desc="A selection of the sketches and finished character work from my uploads."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {artwork.map((piece, index) => (
            <figure key={piece.src} className="overflow-hidden rounded-xl border border-border/60 bg-card/70">
              <div className="relative aspect-[4/5] bg-white">
                <Image
                  src={`/assets/portfolio/${piece.src}`}
                  alt={piece.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-contain"
                  loading={index < 4 ? "eager" : "lazy"}
                />
              </div>
              <figcaption className="px-3 py-2 text-xs text-muted-foreground">
                {piece.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
}
