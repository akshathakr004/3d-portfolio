import { config } from "@/data/config";

export function GET() {
  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Selected work",
    "",
    `- [Rootly case study](${config.site}/projects/rootly): UI/UX design exploration for incident response, with the Figma design file and prototype.`,
    `- [Demon Blob Cursor Pack](${config.social.behance}): Pixel art and animated cursor concept.`,
    `- [Book cover design](${config.social.behance}): The Glow of Reminiscence.`,
    `- [Character art and illustration](${config.social.artstation}): Line art and finished pieces.`,
    "",
    "## Profiles",
    "",
    `- LinkedIn: ${config.social.linkedin}`,
    `- Behance: ${config.social.behance}`,
    `- ArtStation: ${config.social.artstation}`,
    `- GitHub: ${config.social.github}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
