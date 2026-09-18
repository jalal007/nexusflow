import { FeaturesItem } from "../data";
export const Features = () => {
  return (
    <>
      <section
        id="features"
        className="py-24 border-b border-neutral-800 bg-black"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-left max-w-2xl space-y-2 mb-16">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              [ 01 ] CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Engineered for velocity, reliability, and scale.
            </h2>
            <p className="text-sm sm:text-base text-neutral-400">
              Everything required to build, orchestrate, and automate
              mission-critical software workflows.
            </p>
          </div>
          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-800 border border-neutral-800 rounded-xl overflow-hidden">
            {FeaturesItem.map((feature) => (
              <div
                key={feature.id}
                className="p-8 bg-[#0a0a0a] hover:bg-[#111111] transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white mb-6">
                  <img src={feature.icon} alt="" className="w-5 h-5 invert" />
                </div>
                <div className="text-xs font-mono text-neutral-500 mb-1">
                  {feature.id} / {feature.category}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
