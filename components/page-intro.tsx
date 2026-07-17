type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="pt-10 md:pt-0">
      {eyebrow ? (
        <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8b8d91]">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-[36px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#1d1d1f] sm:text-[44px]">
        {title}
      </h1>
      <p className="mt-4 max-w-xl text-[16px] leading-7 text-[#717377]">
        {description}
      </p>
    </section>
  );
}
