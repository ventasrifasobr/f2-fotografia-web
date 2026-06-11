type PageIntroProps = {
  eyebrow?: string
  title: string
  text?: string
}

export function PageIntro({ eyebrow, title, text }: PageIntroProps) {
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8 lg:py-24">
      {eyebrow ? <p className="text-xs uppercase tracking-[0.28em] text-accent">{eyebrow}</p> : null}
      <h1 className="mt-4 font-serif text-5xl leading-tight text-ink md:text-7xl">{title}</h1>
      {text ? <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">{text}</p> : null}
    </section>
  )
}
