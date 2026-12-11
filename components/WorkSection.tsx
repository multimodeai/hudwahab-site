const works = [
  {
    title: "ground-truth",
    description:
      "Checks whether a Quran citation in an AI answer exists, and whether quoted Quran or hadith text matches the source. The check is deterministic, so it is not one AI grading another. Live as a Chrome extension.",
    href: "https://github.com/multimodeai/ground-truth",
  },
  {
    title: "kaya-editor",
    description:
      "A local browser page for reviewing documents that AI agents write. You mark it up and send notes back; nothing is uploaded.",
    href: "https://github.com/multimodeai/kaya-editor",
  },
  {
    title: "BayanLab",
    description:
      "A data API that merges 6+ public sources into one deduplicated feed of Muslim community events and halal businesses, with paying licensees.",
    href: "https://bayanlab.com",
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <p className="text-xs font-semibold tracking-widest text-n-400 uppercase mb-8">
          WORK THAT OPENS
        </p>
        <ul className="flex flex-col divide-y divide-n-200">
          {works.map((work) => (
            <li key={work.title}>
              <a
                href={work.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between py-6 group hover:opacity-70 transition-opacity"
              >
                <div>
                  <h3 className="text-lg font-semibold text-n-900">{work.title}</h3>
                  <p className="text-n-600 text-base mt-2 max-w-lg">{work.description}</p>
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
