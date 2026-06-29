export default function Home() {
  return (
    <main style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      
      {/* HERO SECTION */}
      <section style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', color: 'white', textAlign: 'center', padding: '80px 20px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>CREATOR HEAVEN</h1>
        <p style={{ fontSize: '1.5rem', marginBottom: '10px' }}>One platform. Agentic AI as your co-founder.</p>
        <p style={{ fontSize: '1rem', marginBottom: '30px' }}>Research • Brainstorm • Create • Sell • Grow — all in one heavenly place.</p>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: '#ffd700' }}>ONLY 5% WHEN YOU SELL. YOU KEEP 95%.</p>
        <a href="#waitlist" style={{ background: '#ffd700', color: '#1a1a2e', padding: '15px 40px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}>JOIN THE WAITLIST – IT'S FREE</a>
      </section>

      {/* PROBLEM SECTION */}
      <section style={{ background: '#f9f9f9', padding: '60px 20px', textAlign: 'center', color: '#1a1a2e' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Tired of juggling 10 different tools just to make money online?</h2>
        <p style={{ fontSize: '1rem', maxWidth: '700px', margin: '0 auto 40px' }}>Right now, creators are stuck juggling Gumroad, Canva, Mailchimp, Teachable, and more — wasting time and money before making a single sale.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', maxWidth: '200px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h3>Tool Overload</h3>
            <p>Constant switching between platforms kills your momentum.</p>
          </div>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', maxWidth: '200px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h3>Time & Energy Drain</h3>
            <p>You came here to create — not manage 8 different logins.</p>
          </div>
          <div style={{ background: 'white', padding: '30px', borderRadius: '10px', maxWidth: '200px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            <h3>Expensive Before You Earn</h3>
            <p>$300+ per month in tools before you make your first sale.</p>
          </div>
        </div>
      </section>{/* SOLUTION SECTION */}
      <section style={{ background: 'white', padding: '60px 20px', textAlign: 'center', color: '#1a1a2e' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Creator Heaven — Your All-in-One Creator Platform</h2>
        <p style={{ fontSize: '1rem', maxWidth: '700px', margin: '0 auto 40px' }}>Everything you need in one beautiful, guided space — powered by Agentic AI that actually helps you build a real business.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div style={{ background: '#f0f4ff', padding: '30px', borderRadius: '10px', maxWidth: '180px' }}>
            <h3>Research</h3>
            <p>AI agents find trending opportunities and validate your ideas.</p>
          </div>
          <div style={{ background: '#f0f4ff', padding: '30px', borderRadius: '10px', maxWidth: '180px' }}>
            <h3>Create</h3>
            <p>Brainstorm, write, design, and build digital products with AI.</p>
          </div>
          <div style={{ background: '#f0f4ff', padding: '30px', borderRadius: '10px', maxWidth: '180px' }}>
            <h3>Sell</h3>
            <p>Beautiful storefront, secure delivery, Stripe payments inside.</p>
          </div>
          <div style={{ background: '#f0f4ff', padding: '30px', borderRadius: '10px', maxWidth: '180px' }}>
            <h3>Grow</h3>
            <p>Marketing tools and Growth Agents working for you 24/7.</p>
          </div>
        </div>
      </section>

      {/* AI AGENTS SECTION */}
      <section style={{ background: '#1a1a2e', color: 'white', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Meet Your Personal AI Co-Founder Team</h2>
        <p style={{ marginBottom: '40px' }}>Three powerful agents working 24/7 — so you never have to build alone.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div style={{ background: '#16213e', padding: '30px', borderRadius: '10px', maxWidth: '220px' }}>
            <h3 style={{ color: '#ffd700' }}>Idea-to-Product Agent</h3>
            <p>Takes your rough idea → researches the market → outlines the product → helps you create it → gets it ready to sell.</p>
          </div>
          <div style={{ background: '#16213e', padding: '30px', borderRadius: '10px', maxWidth: '220px' }}>
            <h3 style={{ color: '#ffd700' }}>Launch Agent</h3>
            <p>Writes your sales page, builds email sequences, suggests pricing, and helps you go live.</p>
          </div>
          <div style={{ background: '#16213e', padding: '30px', borderRadius: '10px', maxWidth: '220px' }}>
            <h3 style={{ color: '#ffd700' }}>Growth Agent</h3>
            <p>Analyzes your sales data, tells you what's working, and recommends exactly what to do next.</p>
          </div>
        </div>
      </section>{/* PRICING SECTION */}
      <section style={{ background: '#f9f9f9', padding: '60px 20px', textAlign: 'center', color: '#1a1a2e' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '40px' }}>Fair Pricing That Actually Makes Sense</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: '#1a1a2e' }}>0%</p>
            <p>Until You Sell</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: '#1a1a2e' }}>5%</p>
            <p>Per Sale (That's It)</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '3rem', fontWeight: 'bold', color: '#1a1a2e' }}>95%</p>
            <p>You Keep Every Dollar</p>
          </div>
        </div>
        <p style={{ marginTop: '30px', fontSize: '1.1rem' }}>No subscriptions. No monthly fees. No risk. Just pure upside.</p>
      </section>

      {/* WAITLIST SECTION */}
      <section id="waitlist" style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)', color: 'white', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>Be Among the First Creators in Heaven</h2>
        <p style={{ marginBottom: '40px' }}>Spots for early members are limited. Join now and help shape the future of the platform.</p>
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
          <input type="email" placeholder="Enter your email address" style={{ width: '100%', padding: '15px', borderRadius: '8px', border: 'none', marginBottom: '15px', fontSize: '1rem', boxSizing: 'border-box' }} />
          <input type="text" placeholder="What's your main niche or creation style? (optional)" style={{ width: '100%', padding: '15px', borderRadius: '8px', border: 'none', marginBottom: '15px', fontSize: '1rem', boxSizing: 'border-box' }} />
          <button style={{ background: '#ffd700', color: '#1a1a2e', padding: '15px 40px', borderRadius: '30px', border: 'none', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer', width: '100%' }}>YES! RESERVE MY SPOT IN CREATOR HEAVEN 🙌</button>
          <p style={{ marginTop: '15px', fontSize: '0.85rem', color: '#ccc' }}>We respect your inbox. No spam — ever. Only exciting updates about Creator Heaven. 🔒</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0a0a0a', color: '#ccc', textAlign: 'center', padding: '30px 20px' }}>
        <p>© 2026 Creator Heaven by MeeShell</p>
        <p>Built with ❤️ in Louisiana by MeeShell for EVERYONE the OPPORTUNITY to SUCCEED!!</p>
      </footer>

    </main>
  );
}