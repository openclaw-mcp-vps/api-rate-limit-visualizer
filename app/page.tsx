export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Never Hit a Rate Limit<br />
          <span className="text-[#58a6ff]">Blindly Again</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Real-time visualization of API rate limits across all your services. Get alerts before you hit the wall, track usage history, and keep your integrations running smoothly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
          >
            Start Monitoring — $15/mo
          </a>
          <span className="text-[#8b949e] text-sm">No credit card required for trial</span>
        </div>
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#f85149] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#e3b341] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#3fb950] inline-block"></span>
            <span className="text-[#8b949e] text-xs ml-2">rate-limit-dashboard</span>
          </div>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex justify-between items-center">
              <span className="text-[#79c0ff]">GitHub API</span>
              <span className="text-[#3fb950]">4,823 / 5,000 ▓▓▓▓▓▓▓▓▓░ 96%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#79c0ff]">Stripe API</span>
              <span className="text-[#e3b341]">78 / 100 ▓▓▓▓▓▓▓░░░ 78%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#79c0ff]">Twilio API</span>
              <span className="text-[#58a6ff]">210 / 1,000 ▓▓░░░░░░░░ 21%</span>
            </div>
            <div className="mt-3 text-[#f85149] text-xs">⚠ GitHub API approaching limit — resets in 4m 12s</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited API endpoints monitored",
              "Real-time rate limit charts & alerts",
              "30-day usage history",
              "Webhook & polling integrations",
              "Email & Slack alert notifications",
              "Multi-team access"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which APIs are supported?",
              a: "Any API that returns rate limit headers (X-RateLimit-*, Retry-After, etc.) is supported out of the box. You can also configure custom polling rules for any REST endpoint."
            },
            {
              q: "How does real-time monitoring work?",
              a: "The dashboard polls your configured endpoints at intervals you define and parses rate limit headers. Webhooks can push data instantly when your own services hit thresholds."
            },
            {
              q: "Can I cancel anytime?",
              a: "Yes. Cancel anytime from your billing portal with no questions asked. Your data is retained for 30 days after cancellation."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} API Rate Limit Visualizer. All rights reserved.
      </footer>
    </main>
  );
}
