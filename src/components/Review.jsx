const reviewSteps = [
  {
    number: '01',
    title: 'Share Your Experience',
    description:
      'Tell us how your visit, sample collection, or report delivery went.',
  },
  {
    number: '02',
    title: 'Reviewed by Our Team',
    description:
      'Every submission is read by our quality team to catch delays, errors, or service gaps.',
  },
  {
    number: '03',
    title: 'Action Taken',
    description:
      'We use your input to refine our processes and improve accuracy for future patients.',
  },
];

export default function HowWeReviewSection() {
  return (
    <section
      aria-labelledby="review-experience-heading"
      className="bg-white py-12 px-6 md:py-24 lg:px-8 border-t border-neutral-200/80"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-500">
            Clinical Standards
          </p>
          <h2
            id="review-experience-heading"
            className="mt-3 text-3xl font-medium tracking-tight text-neutral-900 sm:text-4xl"
          >
            How We Review Your Experience
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            Every patient comment is reviewed by our quality team to keep our
            testing accurate, timely, and clear.
          </p>
        </div>

        {/* 3-Step Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {reviewSteps.map((step) => (
            <div
              key={step.number}
              className="group rounded-xl border border-neutral-200 bg-white p-8 transition-colors duration-200 hover:border-neutral-400"
            >
              <span className="font-mono text-xs tracking-[0.15em] text-neutral-400 transition-colors duration-200 group-hover:text-neutral-700">
                {step.number}
              </span>
              <h3 className="mt-6 text-lg font-medium tracking-tight text-neutral-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Metadata Footer */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-neutral-100 pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
          <span>Reviewed by: Quality Assurance Team</span>
          <span className="hidden text-neutral-300 sm:inline" aria-hidden="true">
            /
          </span>
          <span>Avg. Review Time: 24 Hrs</span>
        </div>
      </div>
    </section>
  );
}
