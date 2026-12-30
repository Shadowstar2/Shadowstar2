import PageHeading from './PageHeading';
import SectionHeading from './SectionHeading';

export default function AboutProfile() {
  return <section className="border-t border-line py-8">
    <SectionHeading title="How I work" note="Approach / practice"/>
    <div className="mb-9 max-w-3xl space-y-4 text-sm leading-7 text-slate-400">
      <p>I'm Yang, also known as ShadowstarDev and Shadowstar_2, an independent high school developer and researcher building low-level systems, Minecraft tooling, and edge web applications.</p>
      <p>Rather than writing boilerplate by hand, I treat software engineering as architecture and verification—orchestrating agentic workflows with strict compiler checks, parity benchmarks, and automated test gates to ship fast without breaking invariants. Whether I'm bridging Java FFM to zero-copy Rust compute in Chromoly, building a custom Fabric client and launcher ecosystem in Lepton, or running state-transition sweeps in Python, I care about measurable performance, clean abstractions, and shipping working code every day.</p>
    </div>
  </section>;
}

export function AboutHeader() {
  return <PageHeading crumb="About / 01" title="Ideas into working systems.">Independent software projects, technical experiments, and notes on what I learn along the way.</PageHeading>;
}
