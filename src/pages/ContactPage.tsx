import { FormEvent, useState } from 'react';
import { Reveal, SplitText, RolloverButton } from '../components/MotionPrimitives';

const WHATSAPP_NUMBER = '2348120212149';
const WHATSAPP_DISPLAY = '+234 812 021 2149';

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [compiledMessage, setCompiledMessage] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState('');
  const [budget, setBudget] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const text = [
      'Hello PRIMBEAV Services, I have a new project inquiry:',
      '',
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Company: ${company.trim() || 'Not specified'}`,
      `Project Type: ${projectType || 'Not specified'}`,
      `Budget: ${budget || 'Not specified'}`,
      '',
      'Project Details:',
      message.trim(),
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    setCompiledMessage(text);
    setWhatsappUrl(url);
    setSubmitted(true);
    setCopied(false);

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!compiledMessage) return;
    try {
      await navigator.clipboard.writeText(compiledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCopied(false);
    setName('');
    setEmail('');
    setCompany('');
    setProjectType('');
    setBudget('');
    setMessage('');
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 10,
    border: '1px solid var(--border-hairline)',
    backgroundColor: 'var(--bg-obsidian)',
    color: 'var(--text-white)',
    fontSize: 15,
    outline: 'none',
  };

  return (
    <div>
      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 64 }}>
        <div className="container">
          <div
            className="hero-panel"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              minHeight: 420,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">Contact</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Accepting New Projects
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <SplitText text="LET’S BUILD SOMETHING SMART." className="type-display-xl" />
              <div
                className="hairline-t"
                style={{
                  paddingTop: 24,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <p className="type-lead" style={{ color: 'var(--text-secondary)', maxWidth: 480 }}>
                  Need an AI automation, a custom app, a new website, or ad videography?
                  Tell us what you’re working on.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Grid */}
      <section style={{ paddingBottom: 120 }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 48,
              alignItems: 'start',
            }}
          >
            {/* Left Info */}
            <Reveal>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
                <div className="hairline-b" style={{ paddingBottom: 28 }}>
                  <span className="eyebrow">WhatsApp Direct</span>
                  <h2 className="type-h3" style={{ marginTop: 14 }}>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </h2>
                  <p className="type-small" style={{ color: 'var(--text-muted)', marginTop: 8 }}>
                    Message us directly on WhatsApp for a fast response.
                  </p>
                </div>

                <div className="hairline-b" style={{ paddingBottom: 28 }}>
                  <span className="eyebrow">Prefer email?</span>
                  <h2 className="type-h3" style={{ marginTop: 14 }}>
                    <a href="mailto:hello@primbeav.com">hello@primbeav.com</a>
                  </h2>
                </div>

                <div className="hairline-b" style={{ paddingBottom: 28 }}>
                  <span className="eyebrow">Availability</span>
                  <p className="type-lead" style={{ marginTop: 14, color: 'var(--text-secondary)' }}>
                    Currently accepting new business projects and AI partnerships.
                  </p>
                </div>

                <div>
                  <span className="eyebrow">Follow</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 16 }}>
                    {['Instagram', 'Behance', 'Dribbble', 'LinkedIn'].map((social) => (
                      <a
                        key={social}
                        href={`https://www.${social.toLowerCase()}.com/`}
                        target="_blank"
                        rel="noreferrer"
                        className="type-body"
                        style={{
                          padding: '10px 16px',
                          borderRadius: 10,
                          border: '1px solid var(--border-hairline)',
                          backgroundColor: 'var(--surface-card)',
                        }}
                      >
                        {social} ↗
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Form */}
            <Reveal delay={0.08}>
              <div className="hero-panel" style={{ padding: 'clamp(24px, 4vw, 40px)' }}>
                <h2 className="type-h3" style={{ marginBottom: 28 }}>
                  Tell us about your project
                </h2>

                {submitted ? (
                  <div style={{ padding: '16px 0', display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <h3 className="type-h4">Opening WhatsApp with your project details…</h3>
                    <p className="type-body" style={{ color: 'var(--text-body)' }}>
                      We have compiled your inquiry and opened WhatsApp so you can send it
                      straight to PRIMBEAV Services.
                    </p>

                    <div
                      style={{
                        padding: 18,
                        borderRadius: 12,
                        border: '1px solid var(--border-hairline)',
                        backgroundColor: 'var(--bg-obsidian)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      <span className="type-mono" style={{ color: 'var(--brand-yellow)' }}>
                        Don’t have WhatsApp on your computer?
                      </span>
                      <p className="type-small" style={{ color: 'var(--text-secondary)' }}>
                        No problem—click <strong>Open WhatsApp</strong> to continue via
                        WhatsApp Web, or message us directly on WhatsApp from your phone at{' '}
                        <strong style={{ color: 'var(--text-white)' }}>{WHATSAPP_DISPLAY}</strong>.
                        You can also copy your compiled message below.
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 4 }}>
                      <RolloverButton
                        label="Open WhatsApp"
                        href={whatsappUrl}
                        variant="light"
                      />
                      <RolloverButton
                        label={copied ? 'Message Copied' : 'Copy Message'}
                        variant="dark"
                        onClick={handleCopyMessage}
                      />
                      <RolloverButton
                        label="Edit / New Inquiry"
                        variant="dark"
                        onClick={handleReset}
                      />
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                  >
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 16,
                      }}
                    >
                      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                          Your Name
                        </span>
                        <input
                          required
                          type="text"
                          placeholder="Enter your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          style={inputStyle}
                        />
                      </label>

                      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                          Email Address
                        </span>
                        <input
                          required
                          type="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          style={inputStyle}
                        />
                      </label>
                    </div>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                        Company
                      </span>
                      <input
                        type="text"
                        placeholder="Company or brand name"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        style={inputStyle}
                      />
                    </label>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: 16,
                      }}
                    >
                      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                          Project Type
                        </span>
                        <select
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          style={inputStyle}
                        >
                          <option value="">Select a project type</option>
                          <option value="AI Automation">AI Automation</option>
                          <option value="AI-Powered App">AI-Powered App</option>
                          <option value="Website & Digital Design">Website &amp; Digital Design</option>
                          <option value="Content Creation">Content Creation</option>
                          <option value="Ad Videography">Ad Videography</option>
                          <option value="Other">Other</option>
                        </select>
                      </label>

                      <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                          Budget
                        </span>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          style={inputStyle}
                        >
                          <option value="">Select a budget</option>
                          <option value="$5k – $10k">$5k – $10k</option>
                          <option value="$10k – $25k">$10k – $25k</option>
                          <option value="$25k – $50k">$25k – $50k</option>
                          <option value="$50k+">$50k+</option>
                        </select>
                      </label>
                    </div>

                    <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                        Tell us about your project
                      </span>
                      <textarea
                        required
                        rows={4}
                        placeholder="Share your goals, timeline, and vision..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                    </label>

                    <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div>
                        <RolloverButton label="Send via WhatsApp" type="submit" variant="light" />
                      </div>
                      <span className="type-small" style={{ color: 'var(--text-muted)' }}>
                        Submitting compiles your details and opens WhatsApp to message{' '}
                        {WHATSAPP_DISPLAY}.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
