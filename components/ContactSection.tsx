const rowCls =
  "flex items-center justify-between gap-3 md:gap-6 rounded-2xl border border-n-200 px-4 md:px-8 py-6 text-base md:text-lg font-medium [overflow-wrap:anywhere] text-n-900 hover:border-n-400 transition-colors";

const Arrow = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="flex-shrink-0"
    aria-hidden="true"
  >
    <path d="M4 16L16 4M8 4H16V12" />
  </svg>
);

export default function ContactSection() {
  return (
    <section id="contact" className="py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="bg-white rounded-3xl shadow-card p-6 md:p-16">
          <div className="flex flex-col md:flex-row gap-10 md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-n-400 uppercase mb-4">
                CONTACT
              </p>
              <p className="text-3xl font-semibold text-n-900 leading-snug max-w-md">
                The easiest way to reach me is email or LinkedIn.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:min-w-[22rem]">
              <a href="mailto:hudwahab@gmail.com" className={rowCls}>
                hudwahab@gmail.com
                <Arrow />
              </a>
              <p className="text-base text-n-500 px-4 md:px-8 -mt-1">CV on request by email.</p>
              <a
                href="https://www.linkedin.com/in/hudwahab/"
                target="_blank"
                rel="noopener noreferrer"
                className={rowCls}
              >
                LinkedIn
                <Arrow />
              </a>
            </div>
          </div>
          <p className="text-n-500 text-base mt-10 pt-8 border-t border-n-200">
            I also run a small AI company,{" "}
            <a
              href="https://multimodeai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-n-900 underline underline-offset-4 hover:text-accent transition-colors"
            >
              Multimode AI
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
