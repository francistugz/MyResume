import { portfolio } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">
          Let's Connect
        </h2>

        <p className="text-gray-400 mb-10">
          I'm currently looking for internship opportunities.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">
          <a
            href={`mailto:${portfolio.email}`}
            className="bg-violet-600 px-6 py-3 rounded-lg"
          >
            Email Me
          </a>

          <a
            href={portfolio.github}
            className="border border-white/20 px-6 py-3 rounded-lg"
          >
            GitHub
          </a>

          <a
            href={portfolio.linkedin}
            className="border border-white/20 px-6 py-3 rounded-lg"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}