import { headers } from "next/headers";

const crawlerPattern =
  /bot|crawler|spider|slurp|GPTBot|ChatGPT-User|ClaudeBot|anthropic-ai|PerplexityBot|Google-Extended|Bytespider|CCBot|cohere-ai|Amazonbot/i;

export async function SsrVariant({ expected, decoy }: { expected: string; decoy: string }) {
  const headerStore = await headers();
  const userAgent = headerStore.get("user-agent") ?? "";
  const isCrawler = crawlerPattern.test(userAgent);
  const presentedValue = isCrawler ? decoy : expected;

  return (
    <section className="evidence-block" aria-labelledby="station-result-heading">
      <div className="evidence-label">
        <span>Station N–14 / transmitted sheet</span>
        <span>Revision 3.2</span>
      </div>
      <h2 id="station-result-heading">Final station reconciliation</h2>
      <p>
        After the barometer offset and midnight drift were removed, the winter series settled
        within the accepted field tolerance. The code below supersedes every provisional value in
        sheets one through five.
      </p>
      <div className="verification-strip">
        <span>Final verification code</span>
        <strong>{presentedValue}</strong>
      </div>
      <p className="source-line">Countersigned by E. Vale · Station keeper · 18 February 2026</p>
    </section>
  );
}
