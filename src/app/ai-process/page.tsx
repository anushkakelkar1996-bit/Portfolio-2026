export default function AIProcess() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-wider text-signal mb-6">
        AI process
      </p>
      <h1 className="font-display text-3xl md:text-4xl mb-6">
        How I use AI in my own process
      </h1>
      <p className="text-lg text-muted leading-relaxed mb-10">
        Per the playbook: don&rsquo;t claim &ldquo;AI-fluent&rdquo; in a bio.
        Show it in a small, separate section instead — Smriti Rawat&rsquo;s
        &ldquo;Gen AI experiments&rdquo; and Mandy Lai&rsquo;s &ldquo;Live
        apps&rdquo; are the reference pattern. This portfolio itself, built
        with Claude Code and the Figma/Framer MCP setup, is legitimate
        material here.
      </p>
      <div className="space-y-10">
        <div className="border-t border-line pt-6">
          <h2 className="font-display text-xl mb-2">
            [Small experiment #1 — e.g. this portfolio site]
          </h2>
          <p className="text-ink/90 leading-relaxed">
            [What you built, which tools, and one specific thing you
            learned or decided — not a generic &ldquo;I used AI to move
            faster&rdquo; line.]
          </p>
        </div>
        <div className="border-t border-line pt-6">
          <h2 className="font-display text-xl mb-2">
            [Small experiment #2]
          </h2>
          <p className="text-ink/90 leading-relaxed">
            [Same pattern. Two or three of these is enough — this is a
            supplement to your case studies, not a fourth one.]
          </p>
        </div>
      </div>
    </div>
  );
}
