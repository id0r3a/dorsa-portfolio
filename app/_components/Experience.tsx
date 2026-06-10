import { timeline } from "@/app/_data/experience";
import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <SectionHeading
            label="Education"
            title="Academic Background"
            description="My educational foundation that shaped my skills as a full-stack developer."
          />
        </div>

        <div className="relative max-w-3xl">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, rgba(6,182,212,0.4), rgba(99,102,241,0.4), transparent)",
            }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {timeline.map((entry, i) => (
              <AnimatedSection key={entry.id} delay={0.1 * i} direction="left">
                <div className="relative pl-16">
                  {/* Timeline dot */}
                  <div
                    className="absolute left-4 top-5 w-4 h-4 rounded-full -translate-x-1/2 border-2 border-cyan-500 bg-[#07090f] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </div>

                  {/* Card */}
                  <div className="card-gradient-border p-6">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                      <div>
                        <span
                          className={`inline-block text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full mb-2 ${
                            entry.type === "education"
                              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                              : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          }`}
                        >
                          {entry.type === "education" ? "Education" : "Experience"}
                        </span>
                        <h3 className="text-slate-100 font-bold text-lg leading-tight">
                          {entry.title}
                        </h3>
                        <p className="text-cyan-400 font-medium text-sm mt-0.5">
                          {entry.organization}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-slate-400 text-sm font-medium">
                          {entry.period}
                        </p>
                        {entry.location && (
                          <p className="text-slate-600 text-xs mt-1 flex items-center justify-end gap-1">
                            <svg
                              className="w-3 h-3"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            {entry.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    {entry.description && (
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        {entry.description}
                      </p>
                    )}

                    {/* Tags */}
                    {entry.tags && entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 border border-white/8 text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
