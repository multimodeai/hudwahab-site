import Image from "next/image";

const linkCls =
  "inline-flex items-center gap-2 rounded-full border border-n-200 px-5 py-2.5 text-sm font-medium text-n-600 hover:text-n-900 hover:border-n-400 transition-colors";

export default function HeroSection() {
  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="bg-white rounded-3xl shadow-card overflow-hidden">
          <div className="flex flex-col md:flex-row md:min-h-[480px]">
            <div className="md:w-[46%] flex-shrink-0 p-10 md:p-16 flex flex-col justify-center">
              <h1 className="text-5xl md:text-6xl font-bold text-n-900 mb-5">
                Hud Wahab
              </h1>
              <p className="text-[1.65rem] font-medium text-n-900 leading-[1.4] mb-6 max-w-[28rem]">
                ML engineer in Colorado. I build ML and LLM systems that hold up
                on real data, and the checks that show whether they do.
              </p>
              <p className="text-n-500 text-base mb-8">
                Technical lead on an edge ML system by day. Physics PhD. Fort
                Collins.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/hududed"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/hudwahab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  LinkedIn
                </a>
              </div>
            </div>
            <div className="relative w-full md:w-[55%] min-h-80 md:min-h-0">
              <Image
                src="https://res.cloudinary.com/nmcore/image/upload/hud_rerofh"
                alt="Hud Wahab"
                fill
                className="object-cover object-[30%_15%]"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
