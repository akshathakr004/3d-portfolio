import Link from "next/link";
import { SiArtstation, SiBehance, SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import { Button } from "../ui/button";

const buttons = [
  { name: "GitHub", href: config.social.github, icon: SiGithub },
  { name: "LinkedIn", href: config.social.linkedin, icon: SiLinkedin },
  { name: "Behance", href: config.social.behance, icon: SiBehance },
  { name: "ArtStation", href: config.social.artstation, icon: SiArtstation },
];

export default function SocialMediaButtons() {
  return (
    <div className="z-10 flex items-center">
      {buttons.map(({ name, href, icon: Icon }) => (
        <Link href={href} key={name} target="_blank" rel="noreferrer">
          <Button variant="ghost" aria-label={name}>
            <Icon size={22} />
          </Button>
        </Link>
      ))}
    </div>
  );
}
