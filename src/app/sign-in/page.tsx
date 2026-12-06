import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { AuthForm } from "@/components/AuthForm";
import { AuthSwarmGraph } from "@/components/AuthSwarmGraph";
import { AmbientRelayVideo } from "@/components/AmbientRelayVideo";
import { auth } from "@/lib/auth";
import { VyuhaBrand } from "@/components/ui/Brand";
import {
  ArrowUpRightIcon,
  CheckIcon,
  GitHubIcon,
  RadioIcon,
} from "@/components/ui/Icons";

export default async function SignInPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect("/");
  const mcpUrl = new URL("/api/mcp", process.env.APP_URL ?? "http://localhost:3000").toString();
  const codexConfig = `[mcp_servers.vyuha]\nurl = "${mcpUrl}"\nbearer_token_env_var = "VYUHA_MCP_TOKEN"`;
  const claudeConfig = JSON.stringify({
    type: "http",
    url: mcpUrl,
    headers: { Authorization: "Bearer ${VYUHA_MCP_TOKEN}" },
  });

  return (
    <main className="vyuha-auth-page">
      <section className="vyuha-auth-showcase" aria-labelledby="vyuha-auth-title">
        <div className="vyuha-auth-video" aria-hidden="true">
          <AmbientRelayVideo />
        </div>
        <div className="vyuha-auth-showcase-top">
          <VyuhaBrand tagline="Live agent swarm orchestration" />
          <a
            className="vyuha-auth-source"
            href="https://github.com/canonsoda/vyuha-ai"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon size={17} />
            GitHub
            <ArrowUpRightIcon size={15} />
          </a>
        </div>

        <div className="vyuha-auth-story">
          <div className="vyuha-live-label">
            <RadioIcon size={15} />
            Durable orchestration, visible live
          </div>
          <h1 id="vyuha-auth-title">One ambitious goal. A swarm that proves its work.</h1>
          <p>
            Vyuha AI plans the work, runs specialists in parallel, validates their output, and
            synthesizes one usable result—while you watch the complete execution graph unfold.
          </p>
        </div>

        <AuthSwarmGraph />

        <ul className="vyuha-auth-proof">
          <li><CheckIcon size={15} /> Temporal durability</li>
          <li><CheckIcon size={15} /> Redis replay</li>
          <li><CheckIcon size={15} /> Validated output</li>
        </ul>
      </section>

      <section className="vyuha-auth-entry" aria-label="Vyuha AI account access">
        <AuthForm />
        <p className="vyuha-auth-footnote">Secure sessions powered by Better Auth. Payments stay on Stripe.</p>
        <aside className="vyuha-auth-terminal" aria-label="Connect Codex or Claude Code through MCP">
          <header>
            <span className="vyuha-terminal-lights" aria-hidden="true"><i /><i /><i /></span>
            <strong>Vyuha AI MCP</strong>
            <span>Sign in to create token</span>
          </header>
          <div className="vyuha-terminal-body">
            <div>
              <b>Token</b>
              <code>export VYUHA_MCP_TOKEN=&quot;&lt;token from Connect MCP&gt;&quot;</code>
            </div>
            <div>
              <b>Codex</b>
              <code>{codexConfig}</code>
            </div>
            <div>
              <b>Claude Code</b>
              <code>claude mcp add-json --scope user vyuha &apos;{claudeConfig}&apos;</code>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
