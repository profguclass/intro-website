import home from "./archive/home.html?raw";
import education from "./archive/education.html?raw";
import research from "./archive/research.html?raw";
import websites from "./archive/websites.html?raw";
import shortBio from "./archive/short-bio.html?raw";

// Only local, reviewed HTML fragments. Never put remote or visitor-provided HTML here.
export const archive = {
  home: { title: "Home", path: "/", html: home },
  education: { title: "Education", path: "/education/", html: education },
  research: { title: "Research", path: "/research/", html: research },
  websites: { title: "Websites", path: "/websites/", html: websites },
  "short-bio": { title: "Short Bio", path: "/short-bio/", html: shortBio },
} as const;
