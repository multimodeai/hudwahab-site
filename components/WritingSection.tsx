const papers = [
  {
    title: "Plain gh Is Hard to Beat: what it costs an AI agent to read GitHub",
    year: "2026",
    href: "https://doi.org/10.5281/zenodo.24634662",
  },
  {
    title: "The Token Tax: measuring the ceiling on read-gating in agentic coding sessions",
    year: "2026",
    href: "https://doi.org/10.5281/zenodo.24634664",
  },
  {
    title: "What AI models actually read on your page",
    year: "2026",
    href: "https://doi.org/10.5281/zenodo.24634666",
  },
  {
    title: "Earlier research papers on Google Scholar",
    year: "",
    href: "https://scholar.google.com/citations?user=OOlUKgwAAAAJ",
  },
];

export default function WritingSection() {
  return (
    <section id="writing" className="py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <p className="text-xs font-semibold tracking-widest text-n-400 uppercase mb-8">
          WRITING
        </p>
        <ul className="flex flex-col divide-y divide-n-200">
          {papers.map((p) => (
            <li key={p.href}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between py-5 group hover:opacity-70 transition-opacity"
              >
                <div>
                  <h3 className="text-lg font-semibold text-n-900 max-w-2xl">
                    {p.title}
                  </h3>
                  {p.year && <p className="text-n-500 text-sm mt-1">{p.year}</p>}
                </div>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-n-400 group-hover:text-n-900 transition-colors flex-shrink-0 mt-1 ml-4"
                  aria-hidden="true"
                >
                  <path d="M4 16L16 4M8 4H16V12" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
