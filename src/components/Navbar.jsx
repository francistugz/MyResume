import { portfolio } from "../data/portfolio";

export default function Navbar() {
  const links = [
    "about",
    "skills",
    "projects",
    "experience",
    "education",
    "contact",
  ];

  return (
    <nav className="fixed top-0 w-full backdrop-blur bg-black/40 border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-violet-400">{portfolio.name}</h1>

        <div className="hidden md:flex gap-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="hover:text-violet-400 capitalize"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}