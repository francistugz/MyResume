import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="flex flex-wrap gap-4">
          {portfolio.skills.map((skill) => (
            <span
              key={skill}
              className="bg-zinc-800 px-5 py-3 rounded-full hover:bg-violet-600 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}