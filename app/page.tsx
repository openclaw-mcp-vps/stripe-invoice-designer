export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Invoice Designer
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Custom Branded Invoices{' '}
          <span className="text-[#58a6ff]">for Stripe</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Design beautiful invoice templates with drag-and-drop, connect your Stripe account, and auto-generate branded PDFs for every payment — in any language.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial — $12/mo
          </a>
          <a
            href="#faq"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🎨', title: 'Drag-Drop Designer', desc: 'Visually build invoice templates with your logo, colors, and layout.' },
            { icon: '⚡', title: 'Stripe Webhooks', desc: 'Auto-generate invoices the moment a Stripe payment succeeds.' },
            { icon: '🌍', title: 'Multi-Language', desc: 'Send invoices in your customer\'s language with built-in i18n support.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to brand your Stripe invoices</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited invoice templates',
              'Stripe webhook integration',
              'Automatic PDF generation',
              'Multi-language support',
              'Custom logo & branding',
              'Email delivery included'
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started
          </a>
          <p className="text-[#8b949e] text-xs mt-4">14-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the Stripe integration work?',
              a: 'Connect your Stripe account via OAuth. We listen to payment_intent.succeeded and invoice.paid webhooks and instantly generate a branded PDF invoice using your saved template.'
            },
            {
              q: 'Can I use my own logo and brand colors?',
              a: 'Yes. The drag-drop designer lets you upload your logo, set custom fonts, colors, and layout. Every invoice reflects your brand exactly.'
            },
            {
              q: 'What languages are supported?',
              a: 'We support 20+ languages out of the box. You can set a default language per template or let the system detect your customer\'s locale automatically.'
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Stripe Invoice Designer. All rights reserved.
      </footer>
    </main>
  )
}
