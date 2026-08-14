export default function About() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-wider text-signal mb-6">
        About
      </p>
      <h1 className="font-display text-3xl md:text-4xl mb-8">
        [Your name]
      </h1>
      <div className="space-y-4 text-lg leading-relaxed text-ink/90">
        <p>
          [Two to three paragraphs: background across fintech and wellness
          product design, HCI training, the Mumbai/Seattle lens, and what
          you&rsquo;re building toward now. Write it the way you&rsquo;d
          explain it to a smart peer at a bar, per the voice rules —
          no unearned superlatives, no AI-tell phrasing.]
        </p>
      </div>
    </div>
  );
}
