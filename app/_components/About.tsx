import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";

const highlights = [
  {
    icon: "🎓",
    label: "Education",
    value: "Systemutvecklare .NET",
    sub: "NBI Handelsakademin · 2026",
  },
  {
    icon: "💼",
    label: "Focus",
    value: "Full Stack Development",
    sub: ".NET · React · TypeScript",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Stockholm, Sweden",
    sub: "Open to remote positions",
  },
  {
    icon: "🚀",
    label: "Looking for",
    value: "New Opportunities",
    sub: "Full Stack · Backend · .NET",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <SectionHeading
              label="About Me"
              title="Building the future, one line of code at a time"
            />

            <AnimatedSection delay={0.15}>
              <div className="mt-8 space-y-4 text-slate-400 leading-relaxed text-base sm:text-lg">
                <p>
                  I recently graduated from the{" "}
                  <span className="text-slate-200 font-medium">
                    Systemutvecklare .NET
                  </span>{" "}
                  program and specialize in building modern web applications
                  using{" "}
                  <span className="text-cyan-400 font-medium">
                    .NET, C#, ASP.NET Core
                  </span>
                  ,{" "}
                  <span className="text-indigo-400 font-medium">
                    React, TypeScript
                  </span>{" "}
                  and{" "}
                  <span className="text-cyan-400 font-medium">Next.js</span>.
                </p>
                <p>
                  I enjoy creating scalable backend systems, intuitive user
                  experiences and clean, maintainable code. I care about writing
                  software that is readable, testable and built to last.
                </p>
                <p>
                  I am currently looking for opportunities as a{" "}
                  <span className="text-slate-200 font-medium">
                    Full Stack Developer
                  </span>
                  ,{" "}
                  <span className="text-slate-200 font-medium">
                    Backend Developer
                  </span>{" "}
                  or{" "}
                  <span className="text-slate-200 font-medium">
                    .NET Developer
                  </span>
                  . I am open to both remote positions and opportunities in
                  Stockholm.
                </p>
              </div>
            </AnimatedSection>
          </div>

          {/* Right column — highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.label} delay={0.1 + i * 0.08} direction="up">
                <div className="card-gradient-border p-5 hover:bg-[#141d2e] transition-colors duration-300 group cursor-default">
                  <div className="text-2xl mb-3">{item.icon}</div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-1">
                    {item.label}
                  </p>
                  <p className="text-slate-100 font-semibold text-sm mb-0.5">
                    {item.value}
                  </p>
                  <p className="text-slate-500 text-xs">{item.sub}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
