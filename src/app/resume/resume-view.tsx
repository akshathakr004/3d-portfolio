import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { config } from "@/data/config";

export default function ResumeView() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-4xl flex-col justify-center px-4 pb-20 pt-32 md:px-8">
      <Link href="/" className="mb-12 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="size-4" /> Back to portfolio
      </Link>
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">Profile</p>
      <h1 className="font-display text-5xl font-bold tracking-tight sm:text-7xl">Akshatha Krishnapur</h1>
      <p className="mt-5 text-xl text-muted-foreground">UI/UX Designer &amp; Visual Artist</p>
      <p className="mt-8 max-w-2xl text-base leading-7 text-muted-foreground">
        My current professional profile is available on LinkedIn. I&apos;m also sharing design and illustration work on Behance and ArtStation.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href={config.social.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-85">
          Open LinkedIn profile <ArrowUpRight className="size-4" />
        </Link>
        <Link href={config.social.behance} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm transition hover:bg-secondary">
          View Behance <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </main>
  );
}
