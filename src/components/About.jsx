import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 max-w-5xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-8">About Me</h2>

      <p className="text-gray-400 text-lg leading-8">
        {portfolio.about}
      </p>
    </section>
  );
}