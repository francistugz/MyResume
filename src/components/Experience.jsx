import { portfolio } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold mb-10">Experience</h2>

        <div className="border-l border-violet-600 pl-8 space-y-10">
          {portfolio.experience.map((job) => (
            <div key={job.company}>
              <h3 className="text-2xl font-bold">{job.role}</h3>

              <p className="text-violet-400">{job.company}</p>

              <p className="text-gray-500">{job.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}