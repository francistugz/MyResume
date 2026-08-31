import { portfolio } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {portfolio.projects.map((project) => (
            <div
              key={project.title}
              className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-violet-500"
            >
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

              <p className="text-gray-400 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-sm bg-zinc-800 px-3 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a href={project.github} className="text-violet-400">
                GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}