import { redactedEnvStatus } from "@/config/env";
import { loadDefaultScenario } from "@/domain/defaultScenario";
import { providers } from "@/providers";
import Link from "next/link";

export default function TestBenchPage() {
  const scenario = loadDefaultScenario();
  return (
    <main className="bench">
      <header>
        <Link href="/">Back</Link>
        <h1>Diagnostics</h1>
        <p>
          Secrets are redacted. Live provider status is configuration status, not a successful live
          smoke test.
        </p>
      </header>
      <section className="grid two">
        <article className="panel">
          <h2>Application</h2>
          <dl>
            <dt>Mode</dt>
            <dd>{process.env.APP_MODE ?? "demo"}</dd>
            <dt>Version</dt>
            <dd>0.1.0</dd>
            <dt>Fixture version</dt>
            <dd>2026.06.synthetic</dd>
            <dt>Toll model</dt>
            <dd>2026.06.demo-effective-dated</dd>
          </dl>
        </article>
        <article className="panel">
          <h2>Environment</h2>
          <pre>{JSON.stringify(redactedEnvStatus(), null, 2)}</pre>
        </article>
      </section>
      <section className="grid three">
        {providers().map((provider) => (
          <article className="panel" key={provider.id}>
            <h2>{provider.displayName}</h2>
            <pre>{JSON.stringify(provider.health(), null, 2)}</pre>
          </article>
        ))}
      </section>
      <section className="panel">
        <h2>Fixture Availability</h2>
        <p>
          {scenario.routes.length} route candidates loaded with{" "}
          {scenario.routes[0].provenance.label} provenance.
        </p>
      </section>
    </main>
  );
}
