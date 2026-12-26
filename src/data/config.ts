const config = {
  title: "Akshatha Krishnapur | UI/UX Designer & Visual Artist",
  description: {
    long: "Portfolio of Akshatha Krishnapur, showcasing product design, illustration, character art, and visual design.",
    short:
      "UI/UX design and visual art by Akshatha Krishnapur.",
  },
  keywords: [
    "Akshatha Krishnapur",
    "portfolio",
    "UI/UX design",
    "product design",
    "visual design",
    "illustration",
    "character art",
    "Rootly",
    "Demon Blob Cursor Pack",
  ],
  author: "Akshatha Krishnapur",
  tagline: "UI/UX Designer & Visual Artist",
  email: "",
  site: "https://akshatha-portfolio-nine.vercel.app",
  githubUsername: "akshathakr004",
  githubRepo: "3d-portfolio",
  get ogImg() {
    return this.site + "/assets/portfolio/demon-blob-cursor-pack.png";
  },
  social: {
    github: "https://github.com/akshathakr004",
    linkedin: "https://www.linkedin.com/in/akshatha-krishnapur-175133452/",
    behance: "https://www.behance.net/akshathkrishna6",
    artstation: "https://www.artstation.com/inkedxcandy1",
  },
};

export { config };
