import Image from "next/image";

const paragraphs = [
  "I trained as a physicist (PhD, University of New South Wales) and have spent seven years building ML that has to work on real data.",
  "Today I am technical lead on a Space Force-funded detection system that runs on small edge computers, where every experiment is written down before it is scored.",
  "Many organisations, healthcare first, cannot send their data to outside AI models. The work I care about is private AI that runs on their own hardware, like the on-prem LLM I built that writes security fixes (now a US patent application).",
  "Before that, Bayesian optimization tools for autonomous manufacturing research. I have worked on projects with $3.6M+ in federal research funding (NASA EPSCoR, Navy SBIR, US Space Force SBIR).",
  "I live in Fort Collins, Colorado, and I am usually somewhere near a trail.",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="bg-white rounded-3xl shadow-card overflow-hidden flex flex-col md:flex-row">
          <div className="flex-1 p-10 md:p-16">
            <p className="text-xs font-semibold tracking-widest text-n-400 uppercase mb-8">
              ABOUT
            </p>
            <div className="flex flex-col gap-5 max-w-xl">
              {paragraphs.map((p, i) => (
                <p key={i} className="text-lg text-n-600 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="relative w-full md:w-[40%] min-h-72 md:min-h-0">
            <Image
              src="https://res.cloudinary.com/nmcore/image/upload/hud-river_qg866f"
              alt="Hud Wahab crossing a river on a backcountry trek"
              fill
              className="object-cover object-[center_40%]"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
