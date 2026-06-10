import { skillCategories } from "@/app/_data/skills";
import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      {/* Section divider glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 w-px h-24 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(6,182,212,0.3), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <SectionHeading
            label="Technical Skills"
            title="My Technology Stack"
            description="A collection of technologies I work with to build full-stack applications from backend APIs to polished frontends."
            center
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category, i) => (
            <AnimatedSection key={category.id} delay={0.08 * i}>
              <div
                className={`relative rounded-2xl p-6 border border-white/5 bg-gradient-to-br ${category.gradient} hover:border-white/10 transition-all duration-300 hover:-translate-y-1 group h-full`}
              >
                {/* Icon */}
                <div
                  className={`inline-flex items-center justify-center w-11 h-11 rounded-xl text-xl mb-5 ${category.iconBg}`}
                >
                  {category.icon}
                </div>

                {/* Category name */}
                <h3 className="text-slate-200 font-semibold text-base mb-4">
                  {category.name}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/6 border border-white/8 text-slate-400 group-hover:text-slate-300 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
