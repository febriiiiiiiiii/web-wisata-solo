export const SectionHead = ({ kicker, title, sub, testid }) => (
  <div className="max-w-2xl mb-14 reveal" data-testid={testid}>
    <p className="kicker mb-4">{kicker}</p>
    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory leading-tight">{title}</h2>
    {sub && <p className="mt-4 text-base md:text-lg text-sand leading-relaxed">{sub}</p>}
  </div>
);
