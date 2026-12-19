import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';

const display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '600', '700'] });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500'] });

// Emails Jackie for now. Swap for a scheduling link (Calendly, Cal.com, etc.) when there is one.
const BOOKING_URL = 'mailto:krieger.jacqueline@gmail.com?subject=Consulting%20call';

export const metadata: Metadata = {
  title: 'Jackie Krieger — Get your engineering team faster with AI agents',
  description:
    'I help engineering teams get faster with AI agents. Four weeks, fixed price, in your repos, on your real backlog.',
};

const c = {
  ground: '#12151A',
  panel: '#1B2027',
  line: '#2B313A',
  text: '#F2EEE6',
  soft: '#C9C3B6',
  muted: '#A9A396',
  sand: '#E6C27A',
};

const wrap: CSSProperties = { maxWidth: 1120, margin: '0 auto' };
const eyebrow: CSSProperties = { fontSize: 13, color: c.sand, letterSpacing: '0.04em' };
const h2: CSSProperties = { margin: 0, fontWeight: 600, fontSize: 38, lineHeight: 1.1, letterSpacing: '-0.01em' };
const band: CSSProperties = { background: c.panel, borderTop: `1px solid ${c.line}`, borderBottom: `1px solid ${c.line}` };
const cta: CSSProperties = {
  display: 'inline-block',
  background: c.sand,
  color: c.ground,
  fontWeight: 600,
  textDecoration: 'none',
  borderRadius: 8,
};

const proof = [
  { big: '30% → 76%', small: 'of issues done within a week' },
  { big: '4 months → 2 weeks', small: 'to build the same feature, a year apart' },
  { big: '360 files, overnight', small: 'one engineer moved our whole app to a new design system' },
];

const gets = [
  'Your workflow, written down',
  'A proposal template in Notion',
  'Linear issues scoped for agents',
  'Testing, set up',
  'Your speed, measured before and after',
];

const steps = [
  { title: 'Proposal', text: 'They write it. You sign off.' },
  { title: 'Spec', text: 'Written before any code exists.' },
  { title: 'Small issues', text: 'Agents build them.' },
  { title: 'QA', text: 'The same engineer checks every change.' },
];

export default function ConsultingPage() {
  return (
    <div style={{ background: c.ground, color: c.text, fontSize: 17, lineHeight: 1.5, minHeight: '100vh' }}>
      <header
        style={{ ...wrap, padding: '24px 32px', display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}
      >
        <Link href="/" className={display.className} style={{ fontWeight: 700, fontSize: 21, color: c.text, textDecoration: 'none', padding: '12px 0' }}>
          Jackie Krieger
        </Link>
        <a href={BOOKING_URL} style={{ ...cta, padding: '12px 20px', fontSize: 15 }}>
          Book a call
        </a>
      </header>

      <section style={{ ...wrap, padding: '56px 32px 96px', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'center' }}>
        <div style={{ flex: '999 1 460px', minWidth: 0 }}>
          <div className={mono.className} style={{ ...eyebrow, marginBottom: 20 }}>
            FOR SMALL ENGINEERING TEAMS
          </div>
          <h1 className={display.className} style={{ margin: 0, fontWeight: 700, fontSize: 'clamp(36px, 4.6vw, 58px)', lineHeight: 1.06, letterSpacing: '-0.02em' }}>
            I help engineering teams get faster with AI agents. It takes four weeks.
          </h1>
          <p style={{ margin: '24px 0 0', fontSize: 20, color: c.soft, maxWidth: 520 }}>
            My own team went from 13 days per issue to 2, with the same people.
          </p>
          <a href={BOOKING_URL} style={{ ...cta, marginTop: 36, padding: '16px 28px', fontSize: 18 }}>
            Book a 30-minute call
          </a>
        </div>
        <div style={{ flex: '1 1 380px', minWidth: 0, background: c.panel, border: `1px solid ${c.line}`, borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className={mono.className} style={{ fontSize: 13, color: c.muted }}>
            DAYS TO FINISH A TYPICAL ISSUE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: c.soft, fontSize: 15 }}>
              <span>Last fall</span>
              <span>13 days</span>
            </div>
            <div role="img" aria-label="Bar: 13 days" style={{ height: 28, width: '100%', background: '#4A5361', borderRadius: 6 }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: c.text, fontSize: 15, fontWeight: 600 }}>
              <span>This fall</span>
              <span>2 days</span>
            </div>
            <div role="img" aria-label="Bar: 2 days" style={{ height: 28, width: '15%', background: c.sand, borderRadius: 6 }} />
          </div>
          <div className={display.className} style={{ fontWeight: 700, fontSize: 64, lineHeight: 1, color: c.sand, marginTop: 6 }}>
            7× faster
          </div>
        </div>
      </section>

      <section style={band}>
        <div style={{ ...wrap, padding: '56px 32px', display: 'flex', flexWrap: 'wrap', gap: 20 }}>
          {proof.map((p) => (
            <div key={p.big} style={{ flex: '1 1 280px', padding: '8px 0' }}>
              <div className={display.className} style={{ fontWeight: 700, fontSize: 32, lineHeight: 1, whiteSpace: 'nowrap' }}>
                {p.big}
              </div>
              <div style={{ marginTop: 12, color: c.soft }}>{p.small}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...wrap, padding: '96px 32px', display: 'flex', flexWrap: 'wrap', gap: 56, alignItems: 'flex-start' }}>
        <div style={{ flex: '999 1 420px', minWidth: 0 }}>
          <h2 className={display.className} style={h2}>
            Most teams have the tools and didn&apos;t get faster.
          </h2>
          <p style={{ margin: '20px 0 0', color: c.soft, fontSize: 19, maxWidth: 480 }}>
            I set up the system your agents work inside: how the work gets specced, sliced up, handed off and checked. Four weeks, with your team, in your repos, on your real backlog.
          </p>
        </div>
        <div style={{ flex: '1 1 380px', minWidth: 0, background: c.panel, border: `1px solid ${c.line}`, borderRadius: 16, padding: 32 }}>
          <div className={mono.className} style={{ ...eyebrow, marginBottom: 16 }}>
            WHAT YOU GET
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, fontSize: 18 }}>
            {gets.map((g) => (
              <li key={g} style={{ display: 'flex', gap: 12 }}>
                <span aria-hidden="true" style={{ color: c.sand }}>
                  →
                </span>
                {g}
              </li>
            ))}
          </ul>
          <div className={display.className} style={{ marginTop: 28, paddingTop: 20, borderTop: `1px solid ${c.line}`, fontWeight: 600, fontSize: 22 }}>
            Four weeks · $8,000, fixed
          </div>
        </div>
      </section>

      <section style={band}>
        <div style={{ ...wrap, padding: '72px 32px' }}>
          <h2 className={display.className} style={{ ...h2, marginBottom: 40 }}>
            One engineer owns the whole feature.
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {steps.map((s, i) => (
              <div key={s.title} style={{ flex: '1 1 220px', borderTop: `2px solid ${c.sand}`, paddingTop: 18 }}>
                <div className={mono.className} style={{ fontSize: 13, color: c.muted }}>
                  {i + 1}
                </div>
                <h3 className={display.className} style={{ margin: '8px 0 6px', fontWeight: 600, fontSize: 22 }}>
                  {s.title}
                </h3>
                <p style={{ margin: 0, color: c.soft, fontSize: 16 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ ...wrap, padding: '88px 32px' }}>
        <h2 className={display.className} style={{ margin: 0, fontWeight: 600, fontSize: 30 }}>
          I&apos;m Jackie.
        </h2>
        <p style={{ margin: '12px 0 0', color: c.soft, fontSize: 19, maxWidth: 620 }}>
          I&apos;m the CTO and technical founder of a startup. I still build, and this is how my team works every day.
        </p>
      </section>

      <section id="call" style={{ background: c.sand, color: c.ground }}>
        <div style={{ ...wrap, padding: '72px 32px', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ flex: '999 1 420px', minWidth: 0 }}>
            <h2 className={display.className} style={{ margin: 0, fontWeight: 700, fontSize: 'clamp(32px, 4vw, 46px)', lineHeight: 1.08, letterSpacing: '-0.02em' }}>
              Want to talk it through?
            </h2>
            <p style={{ margin: '12px 0 0', fontSize: 19, color: '#3A3220' }}>Thirty minutes. If I can&apos;t help, I&apos;ll say so.</p>
          </div>
          <a href={BOOKING_URL} style={{ background: c.ground, color: c.text, fontWeight: 600, textDecoration: 'none', padding: '18px 32px', borderRadius: 8, fontSize: 18 }}>
            Book a call
          </a>
        </div>
      </section>
    </div>
  );
}
