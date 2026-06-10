import SectionHeading from "./SectionHeading";
import AnimatedSection from "./AnimatedSection";

const contactLinks = [
  {
    label: "Email",
    value: "dorsamoradi2016@gmail.com",
    href: "mailto:dorsamoradi2016@gmail.com",
    description: "Drop me an email anytime",
    color: "cyan",
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/dorsa-moradi",
    href: "https://www.linkedin.com/in/dorsa-moradi-8704182aa/",
    description: "Let's connect professionally",
    color: "indigo",
    icon: (
      <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "github.com/id0r3a",
    href: "https://github.com/id0r3a",
    description: "See my code and projects",
    color: "violet",
    icon: (
      <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
];

const colorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20",
  indigo: "bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20",
  violet: "bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20",
};

const borderMap: Record<string, string> = {
  cyan: "group-hover:border-cyan-500/30",
  indigo: "group-hover:border-indigo-500/30",
  violet: "group-hover:border-violet-500/30",
};

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <SectionHeading
            label="Contact"
            title="Let's Work Together"
            description="I'm actively looking for new opportunities. Whether you have a role in mind or just want to connect — I'd love to hear from you."
            center
          />
        </div>

        {/* CTA block */}
        <AnimatedSection delay={0.1} className="mb-12">
          <div
            className="relative max-w-2xl mx-auto rounded-2xl p-8 sm:p-10 text-center overflow-hidden border border-white/5"
            style={{
              background:
                "linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(99,102,241,0.06) 100%)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at top, rgba(6,182,212,0.08) 0%, transparent 60%)",
              }}
              aria-hidden="true"
            />
            <h3 className="relative text-slate-100 text-xl sm:text-2xl font-bold mb-3">
              Open to Full Stack, Backend &amp; .NET roles
            </h3>
            <p className="relative text-slate-400 text-base mb-6">
              Based in Stockholm, Sweden — open to both remote and on-site
              positions.
            </p>
            <a
              href="mailto:dorsamoradi2016@gmail.com"
              className="relative inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold text-sm hover:opacity-90 hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-indigo-900/40"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Send me an email
            </a>
          </div>
        </AnimatedSection>

        {/* Contact links grid */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {contactLinks.map((link, i) => (
            <AnimatedSection key={link.label} delay={0.05 + i * 0.1}>
              <a
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto") ? undefined : "noopener noreferrer"
                }
                className={`group flex flex-col items-center text-center p-5 rounded-2xl bg-[#111827] border border-white/5 ${borderMap[link.color]} hover:-translate-y-1 hover:bg-[#141d2e] transition-all duration-300`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors duration-300 ${colorMap[link.color]}`}
                >
                  {link.icon}
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-slate-600 mb-1">
                  {link.label}
                </p>
                <p className="text-slate-300 font-medium text-sm leading-snug">
                  {link.value}
                </p>
                <p className="text-slate-600 text-xs mt-1">{link.description}</p>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
