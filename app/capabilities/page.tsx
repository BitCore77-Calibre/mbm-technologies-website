import type { Metadata } from "next";
import { PageHero } from "../../components/page-hero";
import { capabilities } from "../../lib/content";
import { pageMetadata } from "../../lib/page-metadata";

export const metadata: Metadata = pageMetadata("/capabilities", "Capabilities", "Integrated cybersecurity, blockchain, AI, DeFi, cryptography and cryptoeconomic engineering capabilities.");

export default function CapabilitiesPage() {
  return (
    <main>
      <PageHero index="01" eyebrow="CAPABILITIES" title="Integrated expertise for systems that cannot be fragmented." description="The strongest digital infrastructure emerges when security, cryptography, software, intelligence and economics are engineered as one system—not handed between disconnected teams." />
      <section className="content-section shell">
        <div className="content-intro">
          <h2>From research question to operational system.</h2>
          <p>MBM Technologies works across the full engineering chain: threat and opportunity definition, architecture, protocol design, implementation, validation and operational readiness. Engagements can begin with one specialist workstream and expand into a complete programme.</p>
        </div>
        <div className="detail-grid">
          {capabilities.map((item) => (
            <article className={`detail-card accent-${item.accent}`} key={item.number}>
              <span className="mono">CAPABILITY / {item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="detail-list">{item.points.map(point => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="principle-strip">
          {[
            ["Security before scale", "Trust boundaries and threat models come first; growth comes after the system holds."],
            ["Evidence over theatre", "Every claim is backed by tests, logs or measurements that someone else can inspect."],
            ["Modular architecture", "Components with clear ownership can be replaced or hardened without rebuilding everything."],
            ["Human accountability", "Automation assists decisions; named people stay responsible for consequential actions."],
          ].map(([item, copy], i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><p>{copy}</p></div>)}
        </div>
        <section className="capability-delivery">
          <div className="content-intro"><h2>What an engagement can deliver.</h2><p>The exact output depends on the programme stage. MBM defines deliverables as evidence that another engineer, reviewer or decision-maker can inspect—not as a presentation that disappears after the meeting.</p></div>
          <div className="delivery-grid">
            {[
              ["ARCHITECTURE", "Decision-ready system definition", ["System and trust-boundary maps", "Threat and failure models", "Protocol or service specifications", "Phased implementation roadmap"]],
              ["ENGINEERING", "Controlled implementation", ["Reviewable source components", "Interfaces and integration contracts", "Configuration and dependency records", "Release and rollback criteria"]],
              ["ASSURANCE", "Inspectable technical evidence", ["Automated and adversarial test results", "Telemetry and evidence packages", "Known limitations and residual risk", "Remediation and retest plan"]],
            ].map(([label,title,items]) => <article key={label as string}><span className="mono">{label as string}</span><h3>{title as string}</h3><ul>{(items as string[]).map(item => <li key={item}>{item}</li>)}</ul></article>)}
          </div>
        </section>
      </section>
    </main>
  );
}
