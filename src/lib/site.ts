export const SITE = {
  name: "Saurabh Bhondwe",
  line: "Power BI models and the data platforms under them",
  url: "https://saurabhbhondwe.vercel.app",
  description:
    "Personal projects and writing by Saurabh Bhondwe: Power BI semantic models, SQL, data pipelines and the odd app.",
  github: "https://github.com/AvengedSam",
  linkedin: "https://www.linkedin.com/in/saurabhbhondwe/",
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/writing/", label: "Writing" },
  { href: "/about/", label: "About" },
];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${d} ${month} ${y}`;
}
