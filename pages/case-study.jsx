// Case study pages — artifact-forward, following the deck's internal structure.
// ?p=zillow | hubspot

// ---------- small helpers ----------
const gradeClass = (g) => (g[0] === 'A' ? 'grade a' : g[0] === 'B' ? 'grade b' : (g[0] === 'F' || g[0] === 'D') ? 'grade f' : 'grade');

const Tile = ({ src, cap, capBold, h = 280, cover = false, credit = null }) => (
  <div className={`tile ${cover ? 'cover' : ''}`}>
    <div className="frame" style={{ ['--tile-h']: h + 'px' }}>
      <img src={src} alt={capBold || cap || ''} loading="lazy" />
      {credit && (
        <div className="credit-tag">
          <div className="credit-faces">
            <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
            <img className="credit-face sm" src={ART + credit.face} alt={credit.name} />
          </div>
          <span>Loe &amp; {credit.name} <span className="credit-sub">({credit.role})</span></span>
        </div>
      )}
    </div>
    {(cap || capBold) && <div className="tcap">{capBold && <b>{capBold} </b>}{cap}</div>}
  </div>
);

const Findings = ({ rows, cols = '210px 1fr', numbered = false }) => (
  <div className="findings">
    {rows.map(([t, b], i) => (
      <div className={`finding${numbered ? ' is-numbered' : ''}`} key={i} style={{ '--fcols': numbered ? `28px ${cols}` : cols }}>
        {numbered && <div className="fn">{String(i + 1).padStart(2, '0')}</div>}
        <div className="ft">{t}</div>
        <div className="fb">{b}</div>
      </div>
    ))}
  </div>
);

const StatBand = ({ stats }) => (
  <div className="stats" style={{ ['--cols']: stats.length }}>
    {stats.map((s, i) => (
      <div className="s" key={i}><div className="num">{s.num}</div><div className="cap">{s.cap}</div></div>
    ))}
  </div>
);

const Report = ({ rows }) => (
  <div className="report">
    {rows.map((r, i) => (
      <div className="r" key={i}>
        <div>
          <div className="rt">{r.task}</div>
          {r.detail && <div className="rd">{r.detail}</div>}
        </div>
        <div className="grades">
          {r.to
            ? <><span className={gradeClass(r.from)}>{r.from}</span><span className="arrow">→</span><span className={gradeClass(r.to)}>{r.to}</span></>
            : <span className={gradeClass(r.grade)}>{r.grade}</span>}
        </div>
      </div>
    ))}
  </div>
);

const Steps = ({ items }) => (
  <div className="findings">
    {items.map((it, i) => (
      <div className="finding" key={i} style={{ gridTemplateColumns: '56px 1fr', alignItems: 'baseline' }}>
        <div className="ft" style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-text)', fontSize: 14 }}>{String(i + 1).padStart(2, '0')}</div>
        <div className="fb" style={{ color: 'var(--ink)', fontSize: 17 }}>{it}</div>
      </div>
    ))}
  </div>
);

const Chapter = ({ n, id, label, lead, note, children }) => (
  <section className="chapter wrap" id={id} aria-label={label}>
    <div className="chapter-head">
      <div className="chapter-cols">
        <div className="lead">
          <h2 className="h-lg">{lead}</h2>
        </div>
        <div className="notes">
          {Array.isArray(note) ? note.map((p, i) => <p className="note" key={i}>{p}</p>) : (note && <p className="note">{note}</p>)}
        </div>
      </div>
    </div>
    <div style={{ marginTop: 'clamp(36px,4vw,52px)', display: 'flex', flexDirection: 'column', gap: 'clamp(24px,3vw,40px)' }}>
      {children}
    </div>
  </section>
);

const Pull = ({ children }) => (
  <div className="wrap" style={{ paddingTop: 'clamp(48px,7vw,96px)', paddingBottom: 'clamp(8px,2vw,16px)' }}>
    <p className="pull reveal">{children}</p>
  </div>
);

const NextCase = ({ to, name, kicker }) => (
  <a href={`${to}.html`} className="wrap" style={{ display: 'block', borderTop: '1px solid var(--line)' }}>
    <div className="nextcase">
      <div>
        <div className="lbl">{kicker}</div>
        <div className="nm">{name} →</div>
      </div>
      <span className="read" style={{ alignSelf: 'end' }}>Next case</span>
    </div>
  </a>
);

const CaseHero = ({ c }) => (
  <header className="case-hero wrap">
    <nav className="crumbs" aria-label="Breadcrumb">
      <a href="index.html#work">All work</a>
      <span className="crumb-sep" aria-hidden="true">/</span>
      <span className="crumb-here" aria-current="page">{c.company}</span>
    </nav>
    {c.comingSoon && <div className="soon-banner reveal"><span className="soon-dot"></span>Case study in progress - more coming soon</div>}
    <h1 className="h-xl reveal" style={{ maxWidth: '15em' }}>{c.title}</h1>
    <p className="lede reveal" style={{ marginTop: 'clamp(12px,1.4vw,18px)', maxWidth: '26em' }}>{c.dek}</p>
    <div className="hero-facts reveal">
      <p className="hero-role"><b>{c.meta[0][1]}</b><span className="sep">·</span>{c.meta[1][1]}</p>
      <ul className="hero-tags">{c.meta[2][1].split(' · ').map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  </header>
);

// ---------- case navigation ----------
// Sticky bar under the site nav: lists the chapters, highlights the one being read,
// and shows progress through the case. On small screens it collapses to the current
// chapter, with a tap-to-open list.
const CASE_NAV_CSS = [
  '.case-nav { position: sticky; z-index: 70; margin-top: clamp(4px, 1vw, 12px); background: color-mix(in srgb, var(--paper) 90%, transparent); -webkit-backdrop-filter: saturate(1.4) blur(12px); backdrop-filter: saturate(1.4) blur(12px); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }',
  '.case-nav-inner { display: flex; align-items: center; min-height: 50px; }',
  '.case-nav-list { list-style: none; margin: 0 0 0 -16px; padding: 0; align-self: stretch; display: flex; gap: clamp(4px, 1vw, 12px); overflow-x: auto; scrollbar-width: none; }',
  '.case-nav-list li { display: flex; }',
  '.case-nav .case-nav-list a { align-items: center; justify-content: center; padding: 14px 16px; }',
  '.cn-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; overflow: hidden; }',
  '.cn-bar i { display: block; height: 100%; background: var(--accent); transform-origin: left center; transition: transform .25s ease; }',
  '.case-nav-list::-webkit-scrollbar { display: none; }',
  '.case-nav a { position: relative; display: inline-flex; align-items: baseline; gap: 8px; white-space: nowrap; padding: 14px 0; font-family: var(--font-mono); font-size: 12.5px; letter-spacing: 0.04em; color: var(--ink-3); transition: color .2s; }',
  '.case-nav a:hover { color: var(--ink); }',
  '.case-nav a.done { color: var(--ink-2); }',
  '.case-nav a.active { color: var(--ink); font-weight: 600; }',
  '.case-nav.is-stuck { border-top-color: transparent; }',
  '.case-nav .cn-n { font-family: var(--font-mono); font-size: 11px; color: var(--ink-3); }',
  '.case-nav a.active .cn-n { color: var(--accent-text); }',
  '.case-nav-compact { display: none; }',
  '.case-nav-progress { position: absolute; left: 0; right: 0; bottom: -1px; height: 2px; display: none; gap: 4px; pointer-events: none; }',
  '.case-nav-progress span { flex: 1; height: 2px; overflow: hidden; background: var(--line); }',
  '.case-nav-progress i { display: block; height: 100%; background: var(--accent); transform-origin: left center; transition: transform .1s linear; }',
  '.chapter { scroll-margin-top: 130px; }',
  '.case-rail { display: none; }',
  '@media (min-width: 1100px) {',
  '  .case-nav { display: none; }',
  '  main.page { padding-left: max(0px, calc(250px - (100vw - 1180px) / 2)); }',
  '  .case-rail { display: block; position: fixed; left: 32px; top: 50%; transform: translateY(-50%); width: 180px; z-index: 60; opacity: 0; pointer-events: none; transition: opacity .25s; font-family: var(--font-mono); font-size: 12.5px; letter-spacing: 0.04em; }',
  '  .case-rail.show { opacity: 1; pointer-events: auto; }',
  '  .case-rail ol { list-style: none; margin: 0; padding: 0; }',
  '  .case-rail a { display: block; padding: 9px 0 9px 16px; border-left: 1px solid var(--line-2); color: var(--ink-3); transition: color .2s; }',
  '  .case-rail a:hover { color: var(--ink); }',
  '  .case-rail a.active { color: var(--ink); font-weight: 600; border-left: 2px solid var(--accent); padding-left: 15px; }',
  '  .chapter { scroll-margin-top: 100px; }',
  '}',
  '@media (max-width: 820px) {',
  '  .case-nav-list { display: none; }',
  '  .case-nav-progress { display: flex; }',
  '  .case-nav-compact { display: flex; align-items: center; gap: 12px; width: 100%; padding: 13px 0; background: none; border: 0; color: var(--ink); font: inherit; text-align: left; cursor: pointer; }',
  '  .case-nav-compact .cn-t { flex: 1; min-width: 0; font-family: var(--font-mono); font-size: 12.5px; letter-spacing: 0.04em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
  '  .cn-caret { font-size: 12px; color: var(--ink-3); transition: transform .2s; }',
  '  .cn-caret.up { transform: rotate(180deg); }',
  '  .case-nav-menu { list-style: none; margin: 0; padding-top: 0; padding-bottom: 10px; }',
  '  .case-nav-menu a { display: flex; width: 100%; padding: 11px 0; border-radius: 0; border-top: 1px solid var(--line); }',
  '  .chapter { scroll-margin-top: 120px; }',
  '}',
  '@media (prefers-reduced-motion: reduce) { .case-nav-progress i, .cn-bar i, .case-nav a { transition: none; } }',
].join('\n');

const CaseNav = ({ items }) => {
  const [active, setActive] = React.useState(-1);
  const [fills, setFills] = React.useState(items.map(() => 0));
  const [top, setTop] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  const [stuck, setStuck] = React.useState(false);
  const [past, setPast] = React.useState(false);
  const navRef = React.useRef(null);

  React.useEffect(() => {
    const siteNav = document.querySelector('.nav');
    const onScroll = () => {
      const h = siteNav ? siteNav.getBoundingClientRect().height : 0;
      setTop(h);
      if (navRef.current) setStuck(navRef.current.getBoundingClientRect().top <= h + 1);
      const line = h + Math.max(140, window.innerHeight * 0.35);
      let a = -1;
      items.forEach((_, i) => {
        const el = document.getElementById('ch' + (i + 1));
        if (el && el.getBoundingClientRect().top <= line) a = i;
      });
      setActive(a);
      const lastEl = document.getElementById('ch' + items.length);
      setPast(lastEl ? lastEl.getBoundingClientRect().bottom < line : false);
      const y = window.scrollY + line;
      const secs = items.map((_, i) => document.getElementById('ch' + (i + 1)));
      setFills(secs.map((el, i) => {
        if (!el) return 0;
        const start = el.getBoundingClientRect().top + window.scrollY;
        const next = secs[i + 1];
        const end = next
          ? next.getBoundingClientRect().top + window.scrollY
          : el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight + line;
        return Math.min(1, Math.max(0, (y - start) / Math.max(1, end - start)));
      }));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items]);

  const jump = (i) => (e) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById('ch' + (i + 1));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#ch' + (i + 1));
  };
  const num = (i) => String(i + 1).padStart(2, '0');
  const link = (t, i, withNum) => (
    <a href={'#ch' + (i + 1)} onClick={jump(i)}
      className={i === active ? 'active' : (i < active ? 'done' : '')}
      aria-current={i === active ? 'step' : undefined}>
      {withNum && <span className="cn-n">{num(i)}</span>}{t}
      {!withNum && <span className="cn-bar"><i style={{ transform: i === active ? 'scaleX(1)' : 'scaleX(0)' }} /></span>}
    </a>
  );

  return (
    <>
    <nav className={'case-rail' + (active >= 0 && !past ? ' show' : '')} aria-label="Case study sections, side">
      <ol>{items.map((t, i) => <li key={t}><a href={'#ch' + (i + 1)} onClick={jump(i)} className={i === active ? 'active' : ''} aria-current={i === active ? 'step' : undefined}>{t}</a></li>)}</ol>
    </nav>
    <nav ref={navRef} className={'case-nav' + (stuck ? ' is-stuck' : '')} style={{ top: top }} aria-label="Case study sections">
      <style>{CASE_NAV_CSS}</style>
      <div className="wrap case-nav-inner">
        <ol className="case-nav-list">{items.map((t, i) => <li key={t}>{link(t, i, false)}</li>)}</ol>
        <button type="button" className="case-nav-compact" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <span className="cn-n">{num(Math.max(active, 0))} / {num(items.length - 1)}</span>
          <span className="cn-t">{items[Math.max(active, 0)]}</span>
          <span className={'cn-caret' + (open ? ' up' : '')} aria-hidden="true">▾</span>
        </button>
      </div>
      {open && <ol className="wrap case-nav-menu">{items.map((t, i) => <li key={t}>{link(t, i, true)}</li>)}</ol>}
      <div className="case-nav-progress" aria-hidden="true">
        {fills.map((f, i) => <span key={i}><i style={{ transform: 'scaleX(' + f + ')' }} /></span>)}
      </div>
    </nav>
    </>
  );
};

// ============================================================
// ZILLOW
// ============================================================
const ZillowCase = () => {
  const c = {
    caseNo: 'Case 03', company: 'Zillow', tagline: '',
    title: "Re-architecting sign-in for a housing super-app.",
    dek: "Zillow's sign-in experience needed a major upgrade to become a Housing Super App. At the time, it quietly hurt customers.",
    meta: [['Role', 'Director of Design'], ['Team', '4 designers · 17 PMs · 50+ eng'], ['Scope', 'Onboarding · Product Communications · Authentication · Information Architecture']],
    toc: ['Challenge', 'Audit', 'Best practices', 'Recommendation', 'Momentum'],
  };
  return (
    <div data-screen-label="case-zillow">
      <CaseHero c={c} />
      <CaseNav items={c.toc} />

      <Chapter n="01" id="ch1" label="The challenge"
        lead="Zillow's unconventional sign-in helped in the short term."
        note={["Minimal friction captured a high volume of leads. The same shortcuts made the Housing Super App impossible - blocking customization, slowing product development, and threatening Zillow's high security standards. While the team roadmapped small improvements, I ran an independent audit and crafted a holistic experience strategy to ensure we targeted the highest impact improvements."]}>
        <Findings numbered rows={[
          ["Not personalized", "Zillow couldn't connect behavior and data to an identity. Customers engaged and gave us information; we treated them like strangers."],
          ["Data wasn't protected", "The customer-data infrastructure couldn't protect what people shared."],
          ["Trust low, load high", "Customers were asked to sign in repeatedly, sometimes twice in one session."],
        ]} />
      </Chapter>

      <Chapter n="02" id="ch2" label="Where we were"
        lead="Evaluating the current experience."
        note={["I audited every place sign-in was required, how customers were asked, and what we asked for. The picture: a system that grew one feature at a time."]}>
        <StatBand stats={[
          { num: '21', cap: 'entry points where sign-in was required' },
          { num: '3', cap: 'distinct sign-in patterns' },
          { num: '5', cap: 'fields to sign-in, inconsistently used' },
          { num: '2×', cap: 'sometimes customers signed in twice (Shopping ≠ ZHL tokens)' },
        ]} />
        <div className="subsec">
          <div className="subhead">21 places to sign in</div>
          <div className="authmap">
            <div className="authmap-head">
              <span className="label">21 entry points</span>
              <span className="authmap-count">audited &amp; mapped</span>
            </div>
            <ol className="authmap-grid">
              {[
                "Global navigation",
                "Tour a rental",
                "Save a search",
                "Tour to buy",
                "Save a home",
                "Contact an agent to buy",
                "Claim a home",
                "Ask a question about a rental",
                "Get new listings in email (save search)",
                "MISO seller",
                "Hide a home",
                "ZHL PreQual",
                "Apply to rent",
                "Full Page Auth",
                "Write a review",
                "ZRM top nav (resources, price, post a listing)",
                "View owner dashboard, correct facts, edit photos",
                "PA sign in",
                "ZRM list your properties",
                "PA join",
                "ZRM advertising",
              ].map((item, i) => (
                <li className="authmap-row" key={item}>
                  <span className="authmap-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="authmap-t">{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="subsec">
          <div className="subhead">Three sign in patterns</div>
          <Findings rows={[
            ["Hidden sign-in gate", "Customers acted on what they wanted and were blocked by a sign-in ask."],
            ["Hidden sign-in", "Customers completed a form and were signed in without knowing."],
            ["Visible sign-in", "Customers knew they had to sign in to get what they wanted."],
          ]} />
          <div className="tilerow c3" style={{ marginTop: 'clamp(20px,3vw,36px)' }}>
            <Tile src={ART + 'img-006.jpg'} h={300} capBold="Hidden sign-in gate" cap="Blocked on intent" />
            <Tile src={ART + 'img-021.jpg'} h={300} capBold="Hidden sign-in" cap="Signed in via a form" />
            <Tile src={ART + 'img-026.jpg'} h={300} capBold="Visible sign-in" cap="The honest version" />
          </div>
        </div>
      </Chapter>

      <Chapter n="03" id="ch3" label="Best practices"
        lead="How sign-in was crafted by companies we admired."
        note={["I studied browsing-first apps (Airbnb, Expedia) and transaction-first apps (Robinhood, Ally, CarMax). They behaved differently for a reason, and Zillow was both."]}>
        <div className="principles">
          {[
            { img: 'img-034.jpg', brand: 'Airbnb', t: 'Optional at the start', d: 'Let people in before forcing a decision.' },
            { img: 'img-035.jpg', brand: 'Airbnb', t: 'Consistent fields & UI', d: 'Same ask, same interface, every time.' },
            { img: 'img-039.jpg', brand: 'Airbnb', t: 'Streamline the next time', d: 'Use what you already know.' },
            { img: 'img-038.jpg', brand: 'Expedia', t: "Once you're in, you're in", d: 'One identity across the app.' },
            { img: 'img-041.jpg', brand: 'Expedia', t: 'Reflect customer intent', d: 'Match the moment and the risk.' },
            { img: 'img-042.jpg', brand: 'Robinhood', t: "Build trust when it's sensitive", d: 'More context as the stakes rise.' },
          ].map((p) => (
            <div className="principle" key={p.t}>
              <div className="principle-shot"><img src={ART + p.img} alt={`${p.brand}: ${p.t}`} loading="lazy" /></div>
              <div className="principle-body">
                <div className="principle-brand">{p.brand}</div>
                <h4 className="principle-t">{p.t}</h4>
                <p className="principle-d">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div>
          <div className="subhead">Zillow vs. best practice: the report card</div>
          <Report rows={[
            { task: 'Optional at the start', detail: 'A sign-in at the start, but no way out.', grade: 'B' },
            { task: 'Consistent information & UI', detail: 'Different asks; sometimes signed people in unknowingly.', grade: 'F' },
            { task: 'Streamline future sign-ins', detail: 'Did leverage prior info to streamline form-fills.', grade: 'A' },
            { task: "Once you're in, you're in", detail: 'Multiple sign-ins across Shopping and ZHL.', grade: 'F' },
            { task: 'Reflect customer intent', detail: 'Context provided inconsistently.', grade: 'B' },
            { task: 'Build trust when sensitive', detail: 'No trust-building when Movers might be financing or buying.', grade: 'F' },
          ]} />
        </div>
      </Chapter>

      <Chapter n="04" id="ch4" label="A recommendation"
        lead="Acknowledge constraints and propose a path."
        note={["There was no single right answer until the business decided what it was optimizing for. So the recommendation was a sequence that de-risked the decision, not a finished screen."]}>
        <Findings numbered rows={[
          ["Business model tension", "Volume of unverified leads vs. quality of verified leads and secure transactions, and each added friction somewhere."],
          ["Organizational tension", "One team wanted SMS OTP. Another wanted Email OTP. Prioritizing one taxed the other."],
          ["Tech constraints", "Auth0 / multi-IDP migration forced modals that could add friction."],
          ["Missing insights", "Sign-in events hadn't been tracked consistently, or at all."],
        ]} />
        <div>
          <div className="subhead">Recommended next steps</div>
          <Steps items={[
            'Agree and align on Assurance Levels',
            'Agree on a holistic design recommendation',
            'Mitigate risk through experimentation',
            'Measure potential impact',
            'Agree on the winning sign-in strategy',
            'Agree on a roll-out plan',
          ]} />
        </div>
      </Chapter>

      <div className="wrap pull-interrupt" style={{ paddingTop: 'clamp(48px,7vw,96px)', paddingBottom: 'clamp(8px,2vw,16px)' }}>
        <div className="interrupt-row">
          <div>
            <div className="urgent-tag reveal"><span className="dot"></span>Code red · drop everything</div>
            <p className="pull reveal">In the meantime, execs suddenly uncovered an <em className="marker">urgent (and confidential) business need.</em></p>
          </div>
          <img className="interrupt-cat reveal" src={ART + 'cat-cutout.png'} alt="" aria-hidden="true" loading="lazy" />
        </div>
      </div>

      <Chapter n="05" id="ch5" label="Creating momentum"
        lead="Lead with strategy. Be the player-coach. Be the glue."
        note={["With no PM DRI, thin design resources, and sixteen engineering teams in play, the job was to manufacture alignment, and to keep craft high while doing it.", "I wrote a one page product document, met with my junior designer daily to ensure high craft, ran cross functional design workshops to align on a concept, and teed up customer research to lead through design and create clarity for the business."]}>
        <Findings numbered rows={[
          ["No PM DRI", "Lead with a design strategy."],
          ["Inadequate design resources", "Be a player-coach who designs alongside the team."],
          ["A 16-team cross-company effort", "Be the glue. Surface the gaps, including in engineering."],
        ]} />
        <div className="tilerow c3">
          <Tile src={ART + 'zillow-slack-disconnect-zoom-blur.png'} h={250} cover capBold="Surfacing disconnects" cap="Naming the gaps, in the open." />
          <Tile src={ART + 'img-119.jpg'} h={250} cover capBold="Cross-functional brainstorm" cap="Themes with PM, Content Design, Design, and Research" />
          <Tile src={ART + 'img-064.jpg'} h={250} cover capBold="Creating divergent concepts" cap="So research had something real to test." />
        </div>
        <div className="tilerow c3">
          <Tile src={ART + 'zillow-design-brief-problem-blur.png'} h={300} cover capBold="A one-page product doc" cap="Customer problem, business problem, personas, scenarios." />
          <Tile src={ART + 'zillow-design-brief-doc-blur2.png'} h={300} cover capBold="Teed up research & prototypes" cap="Solving for customers and actionable research outcomes." />
          <Tile src={ART + 'zillow-slack-share-zoom.png'} h={300} cover capBold="Sharing in the open" cap="Eng looped in, Figma open for comment." />
        </div>
      </Chapter>

      <Pull>Great work is never done. The story (probably) lives on to this day.</Pull>
      <NextCase to="vanta" name="Vanta" kicker="Player coach" />
    </div>
  );
};

// ============================================================
// HUBSPOT
// ============================================================
const MEERAH_TOOLS = [
  { name: 'Google Ads', file: 'google-ads' },
  { name: 'Facebook Ads', file: 'facebook-ads' },
  { name: 'Google Sheets', file: 'google-sheets' },
  { name: 'WordPress', file: 'wordpress' },
  { name: 'Shopify', file: 'shopify' },
  { name: 'Optimizely', file: 'optimizely' },
  { name: 'Semrush', file: 'semrush' },
  { name: 'Trello', file: 'trello' },
  { name: 'Google Analytics', file: 'google-analytics' },
  { name: 'Mailchimp', file: 'mailchimp' },
  { name: 'Unbounce', file: 'unbounce' },
  { name: 'Canva', file: 'canva' },
  { name: 'Zapier', file: 'zapier' },
];

const HubspotCase = () => {
  const c = {
    caseNo: 'Case 02', company: 'HubSpot', tagline: '',
    title: "Leading teams to help SMB marketers onboard to CMS Hub in one day, not three months.",
    dek: "How I led a team to solve for customer, product, and organizational problems to help SMB marketers onboard to CMS Hub in one day, not three months.",
    meta: [['Role', 'Senior Manager of Design'], ['Team', '7 designers · 1 UXR · 3 leads'], ['Scope', 'CMS Hub editor · onboarding · blog · developer experience']],
    toc: ['Context', 'User', 'Problems', 'Solutions', 'Impact'],
  };
  return (
    <div data-screen-label="case-hubspot">
      <CaseHero c={c} />
      <CaseNav items={c.toc} />

      <Chapter n="01" id="ch1" label="Setting context"
        lead="HubSpot helps companies grow better."
        note={["HubSpot is a suite of Hubs, each built for a different persona, each sold in Starter, Professional, and Enterprise tiers, except CMS Hub. This was our opportunity."]}>
        <div className="tilerow c2">
          <Tile src={ART + 'img-077.jpg'} h={300} cover capBold="Many Hubs" cap="One per persona: Marketing, Sales, Service, CMS, Ops." />
          <Tile src={ART + 'img-091.jpg'} h={300} cover capBold="The promise." cap="“The only CMS that's powerful and easy to use.” The bar the team had to actually clear." />
        </div>
      </Chapter>

      <Chapter n="02" id="ch2" label="The user"
        lead="Marketing Meerah."
        note={["A small-business marketer juggling content, sales tooling, and a website she'd love to update without a developer. Everything downstream stems from one goal."]}>
        <div className="meerah-story reveal">
          <div className="label" style={{ marginBottom: 18 }}>A day in Meerah's marketing life</div>
          <div className="comic-strip">
            <figure className="comic-panel">
              <div className="comic-frame">
                <span className="comic-no">1</span>
                <img src={ART + 'sketch-juggle.png'} alt="Meerah at her laptop, overwhelmed as data flies between a dozen spreadsheets" />
              </div>
              <div className="comic-cap">A dozen tools. A hundred tabs. One marketer.</div>
            </figure>
            <figure className="comic-panel">
              <div className="comic-frame">
                <span className="comic-no">2</span>
                <img src={ART + 'sketch-cantedit.png'} alt="Meerah panicking in front of a screen that reads CAN'T EDIT" />
              </div>
              <div className="comic-cap">Her own website? She literally can't edit it.</div>
            </figure>
            <figure className="comic-panel">
              <div className="comic-frame">
                <span className="comic-no">3</span>
                <img src={ART + 'sketch-developer.png'} alt="Meerah reluctantly handing cash to a developer to make a change" />
              </div>
              <div className="comic-cap">So every little change means paying a developer.</div>
            </figure>
          </div>
        </div>
        <div className="meerah-tools reveal">
          <div className="label" style={{ marginBottom: 18 }}>The stack she juggles to get it all done</div>
          <div className="tool-grid">
            {MEERAH_TOOLS.map((t) => (
              <div className={'tool' + (t.tint ? ' tool--tint' : '')} key={t.name} style={t.tint ? { background: t.tint } : undefined} title={t.name}>
                <img src={ART + 'tools/' + t.file + '.png'} alt={t.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
        <div className="meerah-move reveal">
          <p className="pull" style={{ margin: 0 }}>Let's move Meerah to <em>HubSpot</em>.</p>
          <figure className="meerah-move-fig">
            <img src={ART + 'meerah-happy.png'} alt="A child's crayon drawing of Meerah, smiling" />
          </figure>
        </div>
      </Chapter>

      <Chapter n="03" id="ch3" label="The problems"
        lead="Customer problems"
        note={["Meerah needs a site she can build, publish, and grow on her own. The product wasn't built for her, and neither, yet, was the internal HubSpot team."]}>
        <div className="subsec reveal" style={{ marginTop: 0 }}>
          <Findings numbered rows={[
            ["3 months to onboard", "Sales → Support → a HubSpot consultant ($500 fee) → Support. Many hand-offs, real cost, lost time."],
            ["A blog built for developers", "Posts lived in HubL templates. Not Meerah's world."],
            ["A hard editor", "Marketers couldn't ship without a developer."],
          ]} />
        </div>
        <div className="subsec reveal">
          <h3 className="h-sub">3 months to onboard</h3>
          <p className="note" style={{ marginTop: 6, marginBottom: 24 }}>Meerah would have many points of contact and pay additional fees, taking precious time to find help.</p>
          <Shot src={ART + 'onboarding-journey.png'} kind="plate" alt="A 38-slide deck mapping HubSpot's CMS onboarding journey, annotated with every hand-off: a $500 consulting fee, Sales, HubSpot Consultant, and repeated Support touch-points." />
        </div>
        <div className="split" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <div className="reveal">
            <h3 className="h-sub">A blog built for developers</h3>
            <p className="note" style={{ marginTop: 6 }}>To change a post, Meerah needed to understand HubL, layouts, and partials. That's not a content tool. It's a codebase.</p>
          </div>
          <Shot src={ART + 'img-094.jpg'} kind="browser" url="design-manager · blog-index.html" />
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <h3 className="h-sub">A hard editor</h3>
          <p className="note" style={{ marginTop: 6, marginBottom: 24 }}>All confirmed through research.</p>
          <div className="hard-editor">
            <Shot src={ART + 'hs-editor.png'} kind="browser" url="app.hubspot.com · page editor" alt="HubSpot's drag-and-drop page editor: a dense panel of modules and nested columns a marketer has to navigate to make a change." />
            <div>
              <div className="label" style={{ marginBottom: 14 }}>Task-by-task grades</div>
              <Report rows={[
                { task: 'Select a theme', grade: 'B' },
                { task: 'Change logo and navigation', grade: 'D+' },
                { task: 'Inline editing', grade: 'B+' },
                { task: 'Adding background image', grade: 'B+' },
                { task: 'Create a folder', grade: 'C' },
                { task: 'Create and add a form', grade: 'F' },
                { task: 'Set up a blog', grade: 'F' },
              ]} />
            </div>
          </div>
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(32px, 4vw, 56px)' }}>
          <h2 className="h-lg" style={{ marginBottom: 'clamp(28px, 3vw, 40px)' }}>Org problems</h2>
          <Findings rows={[
            ["A concerned GM", "“How do I know the UX will be at the level I want? I want an A.”"],
            ["Low UX morale", "“I don't know if my designs were successful. I just do what my PM tells me.”"],
            ["Invisible career bar", "Designers felt they were executing, not deciding, which became an attrition risk."],
          ]} />
        </div>
        <div className="split narrow-img" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <div className="reveal">
            <h3 className="h-sub">A concerned GM</h3>
            <p className="note" style={{ marginTop: 8 }}>HubSpot couldn't agree on what “good” meant. I wrote a problem doc and partnered with the incredible Rosie Osire (UXR) to create Grading Research, a triangulated, A–F read on whether customers could actually get the value they paid for. It rolled out company-wide.</p>
            <div style={{ marginTop: 22 }}>
              <Report rows={[
                { task: 'Select a theme', grade: 'B' },
                { task: 'Change logo & navigation', grade: 'D+' },
                { task: 'Create & add a form', grade: 'F' },
                { task: 'Set up a blog', grade: 'F' },
              ]} />
            </div>
          </div>
          <div className="credit-wrap">
            <Shot src={ART + 'img-099.jpg'} kind="plate" />
            <div className="credit-tag">
              <div className="credit-faces">
                <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                <img className="credit-face sm" src={ART + 'rosie-face.png'} alt="Rosie Osire" />
              </div>
              <span>Loe &amp; Rosie Osire <span className="credit-sub">(UXR partner)</span></span>
            </div>
          </div>
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <h3 className="h-sub">Low UX morale</h3>
          <p className="note" style={{ marginTop: 6, marginBottom: 24 }}>Make one-pagers and design strategy artifacts standard to define and influence how we make product.</p>
          <div className="morale-artifacts">
            <figure className="onepager reveal">
            <div className="onepager-head">
              <span className="onepager-dot"></span>
              <span>One-pager · standard template</span>
            </div>
            <div className="onepager-body">
              <div className="op-row">
                <div className="op-label">User</div>
                <div className="op-bar"></div>
              </div>
              <div className="op-row">
                <div className="op-label">Problem</div>
                <div className="op-bar"></div>
              </div>
              <div className="op-row">
                <div className="op-label">Solution</div>
                <div className="op-bar"></div>
              </div>
              <div className="op-row">
                <div className="op-label">Impact</div>
                <div className="op-bar"></div>
              </div>
            </div>
          </figure>
            <div className="credit-wrap">
              <Shot src={ART + 'jessica-strategy.png'} kind="plate" alt="A design-strategy artifact: a 'Meet Jessica' persona slide paired with 'Jessica's goals': Promote, Nurture, Trace, and Measure ROI." />
              <div className="credit-tag">
                <div className="credit-faces">
                  <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                  <img className="credit-face sm" src={ART + 'philipp-face.png'} alt="Philipp Walzer" />
                </div>
                <span>Loe &amp; Philipp Walzer <span className="credit-sub">(direct report)</span></span>
              </div>
            </div>
          </div>
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <h3 className="h-sub">Invisible career bar</h3>
          <p className="note" style={{ marginTop: 6, marginBottom: 24 }}>Have regular career discussions grounded in role expectations and a documented growth framework.</p>
          <div className="credit-wrap">
            <Shot src={ART + 'career-framework.png'} kind="plate" alt="A documented growth framework: an IC career-pathways matrix, an individual career roadmap, and an impact-over-time progression chart." />
            <div className="credit-tag">
              <div className="credit-faces">
                <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                <img className="credit-face sm" src={ART + 'philipp-face.png'} alt="Philipp Walzer" />
              </div>
              <span>Loe &amp; Philipp Walzer <span className="credit-sub">(direct report)</span></span>
            </div>
          </div>
        </div>
      </Chapter>

      <Chapter n="04" id="ch4" label="Solutions"
        lead="Customer solutions"
        note={["Enable Meerah to build on her own, with a guided start, a marketer-friendly blog, and an editor she could actually use. Then I changed how the org works, so good decisions keep happening after I step back."]}>
        <div className="subsec reveal" style={{ marginTop: 0 }}>
          <Findings numbered rows={[
            ["Easy onboarding", "A theme marketplace, conversational setup, and tools to build solo, live in a day."],
            ["A blog set up for marketers - not developers", "Drag-and-drop modules replaced HubL. Research moved the grade from F to A−."],
            ["An easier editor", "Inline editing and content blocks let marketers ship changes without a developer."],
          ]} />
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <h3 className="h-sub">Easy onboarding</h3>
          <p className="note" style={{ marginTop: 6, marginBottom: 'clamp(24px, 3vw, 36px)' }}>We first bet on a website importer, then killed it; we couldn't import unstructured data. The opposite bet won: enable Meerah to build on her own, and three moves turned a three-month, multi-hand-off setup into a guided first day. A curated marketplace of themes and templates gives her a designed starting point instead of a blank page; conversational onboarding asks a few plain-language questions and tailors the setup to her industry; and guided theme and style settings let her match her brand, with no developer and no ticket.</p>
          <div className="sol-steps">
            <div className="sol-step">
              <h4 className="sol-step-t">A helpful website theme marketplace</h4>
              <div className="credit-wrap">
                <Shot src={ART + 'sol-asset-marketplace.png'} kind="plate" alt="HubSpot's Asset Marketplace, browsing ready-made website themes." />
                <div className="credit-tag">
                  <div className="credit-faces">
                    <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                    <img className="credit-face sm" src={ART + 'sean-face.png'} alt="Sean Landry" />
                  </div>
                  <span>Loe &amp; Sean Landry <span className="credit-sub">(direct report)</span></span>
                </div>
              </div>
            </div>
            <div className="sol-step">
              <h4 className="sol-step-t">Conversational onboarding</h4>
              <div className="credit-wrap">
                <Shot src={ART + 'sol-onboarding-industry.png'} kind="plate" alt="A conversational onboarding step asking 'What industry are you in?' beside trusted-customer logos." />
                <div className="credit-tag">
                  <div className="credit-faces">
                    <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                    <img className="credit-face sm" src={ART + 'sean-face.png'} alt="Sean Landry" />
                  </div>
                  <span>Loe &amp; Sean Landry <span className="credit-sub">(direct report)</span></span>
                </div>
              </div>
            </div>
            <div className="sol-step">
              <h4 className="sol-step-t">Help Meerah build on her own</h4>
              <div className="credit-wrap">
                <Shot src={ART + 'sol-theme-style.png'} kind="plate" alt="A guided 'Customize your theme's style settings' step with color schemes and fonts." />
                <div className="credit-tag">
                  <div className="credit-faces">
                    <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                    <img className="credit-face sm" src={ART + 'sean-face.png'} alt="Sean Landry" />
                  </div>
                  <span>Loe &amp; Sean Landry <span className="credit-sub">(direct report)</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="subsec reveal split narrow-img" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <div>
            <h3 className="h-sub">A blog set up for marketers - not developers</h3>
            <p className="note" style={{ marginTop: 6 }}>Drag-and-drop blog modules and a live preview replaced HubL templates. Research moved the grade from F to A−.</p>
          </div>
          <div className="credit-wrap">
            <Shot src={ART + 'sol-blog-setup-v2.png'} kind="plate" alt="The re-built blog setup: a content editor and a marketer-friendly blog post list with live preview." />
            <div className="credit-tag">
              <div className="credit-faces">
                <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                <img className="credit-face sm" src={ART + 'aburton-face.png'} alt="A Burton" />
              </div>
              <span>Loe &amp; A Burton <span className="credit-sub">(direct report)</span></span>
            </div>
          </div>
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(12px, 1.5vw, 20px)' }}>
          <h3 className="h-sub">An easier editor</h3>
          <p className="note" style={{ marginTop: 6, marginBottom: 24 }}>Inline editing and content blocks let marketers change copy, images, and CTAs directly on the page.</p>
          <div className="credit-wrap">
            <Shot src={ART + 'sol-editor.png'} kind="browser" url="app.hubspot.com/cms/editor" alt="The new drag-and-drop page editor with inline text editing." />
            <div className="credit-tag">
              <div className="credit-faces">
                <img className="credit-face lg" src={ART + 'loe-face.png'} alt="Loe" />
                <img className="credit-face sm" src={ART + 'christel-face.png'} alt="Christel Kemp" />
              </div>
              <span>Loe &amp; Christel Kemp <span className="credit-sub">(direct report)</span></span>
            </div>
          </div>
        </div>
        <div className="subsec reveal" style={{ marginTop: 'clamp(32px, 4vw, 56px)' }}>
          <h2 className="h-lg" style={{ marginBottom: 'clamp(28px, 3vw, 40px)' }}>Org solutions</h2>
          <Findings rows={[
            ["Grading Research", "Triangulated insights that communicate experience readiness. PMs could finally prioritize, and it was adopted company-wide."],
            ["One-pagers as standard", "User · Problem · Hypothesis · Results · Conclusion. It changed how the org documents work."],
            ["Customer-Centric Team Missions", "Every initiative answers three questions: who, how, and what outcome."],
            ["Performance & hiring", "A clear promotion benchmark with HR, and full candidate slates with under-represented talent."],
            ["Highlighting great work", "Led critiques toward feedback and questioning; pulled in external super-powers when needed."],
          ]} />
        </div>
      </Chapter>

      <Chapter n="05" id="ch5" label="Impact"
        lead="Impact">
        <StatBand stats={[
          { num: '1 day', cap: 'to a live site, down from three months' },
          { num: '+38%', cap: 'activation for the CMS Hub offering' },
          { num: '8,000', cap: 'new CMS Starter portals, 3 months post-launch' },
        ]} />
        <StatBand stats={[
          { num: '10%', cap: 'of CMS Starter customers upgrading to Professional, YoY' },
          { num: '5', cap: 'well-deserved promotions on the design team' },
          { num: '1 of 25', cap: '2021 HubSpot Great Manager Award · 550 nominees' },
        ]} />
        <div>
          <div className="label" style={{ marginBottom: 16 }}>The editor, re-graded</div>
          <Report rows={[
            { task: 'Change logo & navigation', from: 'D+', to: 'A' },
            { task: 'Set up a blog', from: 'F', to: 'A' },
            { task: 'Create a folder', from: 'C', to: 'B' },
            { task: 'Select a theme', from: 'B', to: 'B' },
          ]} />
        </div>
        <div className="split narrow-img" style={{ marginBottom: 'clamp(44px, 6vw, 76px)' }}>
          <div className="reveal">
            <h3 className="h-md">Design Excellence</h3>
            <p className="note" style={{ marginTop: 8 }}>Five promotions, HubSpot's most diverse design team, and internal talent trying to transfer in. The team nominated me for the 2021 Great Manager Award, one of 25 chosen from 550 nominees.</p>
            <p className="note" style={{ marginTop: 8 }}>Teams are the work. Build them right and the product follows.</p>
          </div>
          <Shot src={ART + 'img-144.jpg'} kind="plate" />
        </div>
      </Chapter>

      <NextCase to="zillow" name="Zillow" kicker="Player coach" />
    </div>
  );
};

// Vanta: public overview, with the full case studies behind a password.
// The password is never stored here: only a PBKDF2 hash of it, checked in the browser.
// The case studies themselves are encrypted with the same password (AES-GCM, key from PBKDF2).
const VANTA_PW = { salt: '924f581efc6cab32917eb17f0969a591', hash: '6f049d76f54083b1f8a2f4519aa56b2e12a8d0491a6497afaa564726b79ff708', iterations: 210000 };

const VANTA_CSS = [
  '.v-rows { display: flex; flex-direction: column; margin-top: clamp(28px,3.4vw,44px); }',
  '.v-row { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: clamp(28px,4vw,56px); align-items: center; padding: clamp(28px,3.4vw,40px) 0; border-top: 1px solid var(--line); transition: opacity .6s ease, filter .6s ease; }',
  '.v-locked .v-row { opacity: .55; filter: saturate(.6); }',
  '.v-shot { border-radius: 14px; overflow: hidden; border: 1px solid var(--line); background: #ecebe8; box-shadow: 0 18px 40px rgba(28,24,21,.10); }',
  '.v-shot img { display: block; width: 100%; height: auto; }',
  '.v-sketch { border-radius: 14px; border: 1px solid var(--line); background: #fff; display: flex; justify-content: center; padding: clamp(18px,2.4vw,28px); }',
  '.v-sketch img { display: block; width: 72%; height: auto; }',
  '.v-copy { display: flex; flex-direction: column; gap: 14px; }',
  '.v-label { display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 12.5px; letter-spacing: .04em; color: var(--accent-text); }',
  '.v-label svg { width: 13px; height: 13px; color: var(--ink-3); }',
  '.v-impact { margin: 0; font-family: var(--font-serif, Fraunces, serif); font-size: clamp(24px,2.4vw,30px); line-height: 1.2; color: var(--ink); }',
  '.v-how { margin: 0; font-size: 17px; line-height: 1.5; color: var(--ink-2); }',
  '.v-read { align-self: flex-start; margin-top: 4px; font: inherit; font-size: 15px; font-weight: 600; padding: 12px 20px; border-radius: 8px; border: 0; background: var(--ink); color: var(--paper); cursor: pointer; animation: v-rise .6s cubic-bezier(.2,.7,.2,1) both .2s; }',
  '.v-lock { margin-top: clamp(22px,2.6vw,32px); display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: clamp(22px,2.6vw,28px) clamp(22px,2.8vw,32px); border: 1px solid var(--line); border-radius: 14px; background: #fff; transition: opacity .4s ease, transform .4s ease; }',
  '.v-lock-out { opacity: 0; transform: translateY(-12px) scale(.98); pointer-events: none; }',
  '.v-lock h2 { display: flex; align-items: center; gap: 8px; margin: 0 0 6px; font-size: 19px; font-weight: 600; line-height: 1.3; }',
  '.v-lock h2 svg { width: 16px; height: 16px; }',
  '.v-lock p { margin: 0; font-size: 15px; color: var(--ink-2); }',
  '.v-lock form { display: flex; gap: 10px; align-items: center; }',
  '.v-lock input { font: inherit; font-size: 15px; padding: 12px 14px; border: 1px solid var(--line-2); border-radius: 8px; width: 220px; background: var(--paper); color: var(--ink); }',
  '.v-lock button { font: inherit; font-size: 15px; font-weight: 600; padding: 12px 20px; border-radius: 8px; border: 0; background: var(--ink); color: var(--paper); cursor: pointer; }',
  '.v-lock button[disabled] { opacity: .6; cursor: default; }',
  '.v-err { color: #b3412f !important; margin-top: 6px !important; }',
  '.v-later { margin: 4px 0 0; font-family: var(--font-mono); font-size: 13px; color: var(--ink-3); }',
  '.v-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }',
  '.v-case { scroll-margin-top: 120px; }',
  '.v-case .ss-sec { scroll-margin-top: 120px; }',
  '.v-case:first-of-type { margin-top: clamp(40px,5vw,64px); }',
  '.v-case + .v-case { margin-top: clamp(72px,9vw,120px); padding-top: clamp(56px,7vw,88px); border-top: 1px solid var(--line-2); }',
  '.ss { display: flex; flex-direction: column; gap: clamp(56px,7vw,88px); margin-top: clamp(40px,5vw,56px); }',
  '.ss img { display: block; width: 100%; height: auto; border-radius: 12px; border: 1px solid var(--line); box-shadow: 0 14px 32px rgba(28,24,21,.08); cursor: zoom-in; background: #fff; }',
  '.ss-top { display: flex; flex-direction: column; gap: 20px; }',
  '.ss-kick { font-family: var(--font-mono); font-size: 13px; color: var(--accent-text); letter-spacing: .02em; }',
  '.ss-muted { color: var(--ink-3); }',
  '.ss-h1 { margin: 0; font-family: var(--font-serif, Fraunces, serif); font-weight: 600; font-size: clamp(34px,4.6vw,56px); line-height: 1.04; letter-spacing: -.02em; max-width: 15em; }',
  '.ss-lede { margin: 0; font-size: clamp(18px,1.6vw,21px); line-height: 1.45; color: var(--ink-2); max-width: 34em; }',
  '.ss-stats { margin-top: 10px; padding-top: 22px; border-top: 1px solid var(--line); display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 28px; }',
  '.ss-stats b { display: block; font-size: clamp(24px,2.4vw,30px); font-weight: 600; margin-bottom: 6px; }',
  '.ss-stats span { font-size: 15px; line-height: 1.4; color: var(--ink-2); }',
  '.ss-sec { display: flex; flex-direction: column; gap: 28px; }',
  '.ss-two { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: clamp(28px,4vw,56px); align-items: start; }',
  '.ss-two h2 { margin: 0; font-family: var(--font-serif, Fraunces, serif); font-weight: 600; font-size: clamp(28px,3vw,40px); line-height: 1.1; }',
  '.ss-two p { margin: 0; font-size: 17px; line-height: 1.55; color: var(--ink-2); }',
  '.ss-grid2 { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 16px; }',
  '.ss-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }',
  '.ss-quote { border: 1px solid var(--line); border-radius: 14px; padding: 22px 24px; background: #fff; }',
  '.ss-quote p { margin: 0 0 10px; font-family: var(--font-serif, Fraunces, serif); font-size: 21px; line-height: 1.3; }',
  '.ss-quote div { font-size: 14px; color: var(--ink-3); }',
  '.ss-fig { margin: 0; display: flex; flex-direction: column; gap: 10px; }',
  '.ss-fig figcaption { font-family: var(--font-mono); font-size: 12px; line-height: 1.45; color: var(--ink-3); }',
  '.ss-close { margin: 0; font-family: var(--font-serif, Fraunces, serif); font-size: clamp(26px,3vw,38px); line-height: 1.18; max-width: 22em; }',
  '.v-rail ol { max-height: calc(100vh - 160px); overflow-y: auto; scrollbar-width: none; }',
  '.v-rail .v-par a { padding-top: 14px; color: var(--ink-2); line-height: 1.3; }',
  '.v-rail .v-par:first-child a { padding-top: 9px; }',
  '.v-rail .v-rn { display: block; font-size: 11px; color: var(--accent-text); margin-bottom: 3px; }',
  '.v-rail .v-sub a { padding: 6px 0 6px 28px; font-size: 12px; }',
  '.v-rail .v-sub a.active { padding-left: 27px; }',
  '.v-cnav .case-nav-list { display: none; }',
  '.v-cnav .case-nav-compact { display: flex; align-items: center; gap: 12px; width: 100%; padding: 13px 0; background: none; border: 0; color: var(--ink); font: inherit; text-align: left; cursor: pointer; }',
  '.v-cnav .case-nav-compact .cn-t { flex: 1; min-width: 0; font-family: var(--font-mono); font-size: 12.5px; letter-spacing: 0.04em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }',
  '.v-cnav .cn-caret { font-size: 12px; color: var(--ink-3); transition: transform .2s; }',
  '.v-cnav .cn-caret.up { transform: rotate(180deg); }',
  '.v-cnav .case-nav-menu { list-style: none; margin: 0; padding-top: 0; padding-bottom: 10px; max-height: 60vh; overflow-y: auto; }',
  '.v-cnav .case-nav-menu a { display: flex; width: 100%; padding: 11px 0; border-top: 1px solid var(--line); }',
  '.v-cnav .case-nav-menu .v-par a { color: var(--ink); font-weight: 600; }',
  '.v-cnav .case-nav-menu .v-sub a { padding-left: 18px; }',
  '@keyframes v-rise { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: none; } }',
  '.v-case { animation: v-rise .8s cubic-bezier(.2,.7,.2,1) both .15s; }',
  '.v-case + .v-case { animation-delay: .3s; }',
  '.v-zoom { position: fixed; inset: 0; z-index: 1000; background: rgba(20,17,14,.88); display: flex; align-items: center; justify-content: center; padding: 4vw; cursor: zoom-out; }',
  '.v-zoom img { max-width: 100%; max-height: 100%; border-radius: 10px; box-shadow: 0 30px 80px rgba(0,0,0,.4); background: #fff; }',
  '.v-zoom button { position: absolute; top: 18px; right: 22px; font: inherit; font-size: 15px; color: #fff; background: rgba(255,255,255,.14); border: 0; border-radius: 999px; padding: 8px 14px; cursor: pointer; }',
  '@media (max-width: 820px) { .v-row { grid-template-columns: 1fr; } .v-row .v-copy { order: 2; } .v-lock { flex-direction: column; align-items: stretch; } .v-lock form { flex-direction: column; align-items: stretch; } .v-lock input { width: auto; } .ss-two, .ss-grid2, .ss-grid3, .ss-stats { grid-template-columns: 1fr; } }',
  '@media (prefers-reduced-motion: reduce) { .v-case, .v-read { animation: none; } .v-lock, .v-row { transition: none; } }',
].join('\n');

const VantaLockIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <rect x="3" y="7" width="10" height="7" rx="1.6" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
  </svg>
);

const vantaKey = async (pw, salt, usage) => {
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, [usage === 'bits' ? 'deriveBits' : 'deriveKey']);
  return { base, enc };
};

const vantaCheck = async (pw) => {
  const { base, enc } = await vantaKey(pw, null, 'bits');
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(VANTA_PW.salt), iterations: VANTA_PW.iterations, hash: 'SHA-256' }, base, 256);
  return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, '0')).join('') === VANTA_PW.hash;
};

const vantaB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const vantaDecrypt = async (pw) => {
  const res = await fetch(ART + 'vanta-selfserve.enc', { cache: 'no-cache' });
  if (!res.ok) throw new Error('missing');
  const box = await res.json();
  const { base } = await vantaKey(pw, null, 'key');
  const salt = new Uint8Array(box.salt.match(/../g).map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: box.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: vantaB64(box.iv) }, key, vantaB64(box.ct));
  const data = JSON.parse(new TextDecoder().decode(plain));
  return { ss: data.ss || data.html || null, ops: data.ops || null };
};

const VANTA_CASES = [
  { id: 'v-case-ss', key: 'ss', no: '01', short: 'Getting customers audit-ready' },
  { id: 'v-case-ops', key: 'ops', no: '02', short: 'Raising the bar on craft' },
];

const vantaScrollTo = (id) => {
  const off = () => (window.innerWidth >= 1100 ? 90 : 130);
  const go = () => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off(), behavior: 'smooth' });
  };
  go();
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el && Math.abs(el.getBoundingClientRect().top - off()) > 40) go();
  }, 900);
  history.replaceState(null, '', '#' + id);
};

// Left rail like the other case studies, with each case study as a parent and its sections beneath.
const VantaNav = ({ groups }) => {
  const flat = [];
  groups.forEach((g) => {
    flat.push({ id: g.id, label: g.short, no: g.no, parent: true });
    g.secs.forEach((x) => flat.push({ id: x.id, label: x.label }));
  });
  const [active, setActive] = React.useState(-1);
  const [show, setShow] = React.useState(false);
  const [top, setTop] = React.useState(0);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const siteNav = document.querySelector('.nav');
    const onScroll = () => {
      const h = siteNav ? siteNav.getBoundingClientRect().height : 0;
      setTop(h);
      const line = h + Math.max(140, window.innerHeight * 0.35);
      let a = -1;
      flat.forEach((it, i) => { const el = document.getElementById(it.id); if (el && el.getBoundingClientRect().top <= line) a = i; });
      setActive(a);
      const last = document.getElementById(groups[groups.length - 1].id);
      setShow(a >= 0 && !!last && last.getBoundingClientRect().bottom > line);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [groups]);

  const jump = (id) => (e) => { e.preventDefault(); setOpen(false); vantaScrollTo(id); };
  const item = (it, i) => (
    <li key={it.id} className={it.parent ? 'v-par' : 'v-sub'}>
      <a href={'#' + it.id} onClick={jump(it.id)} className={i === active ? 'active' : ''} aria-current={i === active ? 'step' : undefined}>
        {it.parent && <span className="v-rn">Case study {it.no}</span>}{it.label}
      </a>
    </li>
  );
  const cur = flat[Math.max(active, 0)];
  const curGroup = groups.find((g) => g.id === cur.id || g.secs.some((x) => x.id === cur.id)) || groups[0];

  return (
    <>
      <nav className={'case-rail v-rail' + (show ? ' show' : '')} aria-label="Vanta case studies, side">
        <ol>{flat.map(item)}</ol>
      </nav>
      {show && (
        <nav className="case-nav v-cnav is-stuck" style={{ position: 'fixed', left: 0, right: 0, top: top, margin: 0 }} aria-label="Vanta case studies">
          <div className="wrap case-nav-inner">
            <button type="button" className="case-nav-compact" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
              <span className="cn-n">{curGroup.no}</span>
              <span className="cn-t">{cur.parent ? cur.label : curGroup.short + ' · ' + cur.label}</span>
              <span className={'cn-caret' + (open ? ' up' : '')} aria-hidden="true">▾</span>
            </button>
          </div>
          {open && <ol className="wrap case-nav-menu">{flat.map(item)}</ol>}
        </nav>
      )}
    </>
  );
};

const VantaCase = () => {
  const [pw, setPw] = React.useState('');
  const [status, setStatus] = React.useState('locked');
  const [docs, setDocs] = React.useState({ ss: null, ops: null });
  const [zoom, setZoom] = React.useState(null);
  const open = status === 'open';
  const unlocked = open || status === 'leaving';

  const unlock = async (e) => {
    e.preventDefault();
    if (!pw) return;
    setStatus('checking');
    let ok = false;
    try { ok = await vantaCheck(pw); } catch (err) { ok = false; }
    if (!ok) { setStatus('error'); return; }
    let d = { ss: null, ops: null };
    try { d = await vantaDecrypt(pw); } catch (err) { d = { ss: null, ops: null }; }
    setPw('');
    setDocs(d);
    setStatus('leaving');
    setTimeout(() => setStatus('open'), 420);
  };

  const jump = (id) => (e) => { if (e) e.preventDefault(); vantaScrollTo(id); };
  const [groups, setGroups] = React.useState([]);

  const onDocClick = (e) => { if (e.target && e.target.tagName === 'IMG') setZoom({ src: e.target.src, alt: e.target.alt }); };

  React.useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setZoom(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  React.useEffect(() => {
    if (!open) return;
    const gs = VANTA_CASES.filter((c) => docs[c.key]).map((c) => {
      const art = document.getElementById(c.id);
      const secs = art ? Array.from(art.querySelectorAll('.ss-sec')).map((sec, i) => {
        sec.id = c.id + '-s' + (i + 1);
        const k = sec.querySelector('.ss-kick');
        const t = k ? k.textContent : '';
        return { id: sec.id, label: (t.split('·')[1] || t).trim() };
      }) : [];
      return { ...c, secs };
    });
    setGroups(gs);
  }, [open, docs]);

  const shown = VANTA_CASES.filter((c) => docs[c.key]);
  const readBtn = (key, id) => (open && (docs[key]
    ? <button type="button" className="v-read" onClick={jump(id)}>Read the case study ↓</button>
    : <p className="v-later">Full case study coming soon</p>));
  const label = <div className="v-label">{!unlocked && <VantaLockIcon />}Impact</div>;

  return (
    <div data-screen-label="case-vanta">
      <style>{CASE_NAV_CSS}</style>
      <style>{VANTA_CSS}</style>
      <header className="case-hero wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="index.html#work">All work</a>
          <span className="crumb-sep" aria-hidden="true">/</span>
          <span className="crumb-here" aria-current="page">Vanta</span>
        </nav>
        <h1 className="h-xl reveal" style={{ maxWidth: '15em' }}>Getting customers audit-ready, and helping Vanta ship faster.</h1>
      </header>

      <div className="wrap">
        {!open && (
          <section className={'v-lock' + (status === 'leaving' ? ' v-lock-out' : '')} aria-live="polite">
            <div>
              <h2><VantaLockIcon />Two case studies, password protected</h2>
              <p>They include internal metrics and work in progress. Reach out and I’ll share the password.</p>
              {status === 'error' && <p className="v-err" role="alert">That password didn’t work. Try again.</p>}
            </div>
            <form onSubmit={unlock}>
              <label htmlFor="vanta-pw" className="v-sr">Password</label>
              <input id="vanta-pw" type="password" placeholder="Password" autoComplete="current-password" value={pw} onChange={(e) => setPw(e.target.value)} />
              <button type="submit" disabled={status === 'checking' || status === 'leaving'}>{status === 'checking' || status === 'leaving' ? 'Unlocking…' : 'Unlock'}</button>
            </form>
          </section>
        )}

        <div className={'v-rows' + (unlocked ? '' : ' v-locked')}>
          <div className="v-row">
            <div className="v-shot"><img src={ART + 'vanta-selfserve-home.webp'} alt="Vanta's redesigned agent-forward Home, with a SOC 2 setup checklist" /></div>
            <div className="v-copy">
              {label}
              <p className="v-impact">Got first-time customers audit-ready faster by improving activation’s leading indicators.</p>
              <p className="v-how">More teammate invites, week-one policy adoption and identity-provider connections. I led a five-week discovery sprint and the designers who shipped captive onboarding, designing hands-on alongside them.</p>
              {readBtn('ss', 'v-case-ss')}
            </div>
          </div>
          <div className="v-row">
            <div className="v-copy">
              {label}
              <p className="v-impact">Raised the bar on craft by defining how design, product and engineering ship together.</p>
              <p className="v-how">I defined design’s place in Vanta’s delivery framework, negotiated it with engineering, product and ops, then rolled it out across the org.</p>
              {readBtn('ops', 'v-case-ops')}
            </div>
            <div className="v-sketch"><img src={ART + 'vanta-6plus1-sketch.webp'} alt="Hand-drawn sketch of a designer with three design cards in a box labeled For this cycle" /></div>
          </div>
        </div>

        {open && shown.length > 0 && (
          <>
            {groups.length > 0 && <VantaNav groups={groups} />}
            {shown.map((c) => (
              <article key={c.id} id={c.id} className="v-case" onClick={onDocClick}>
                <div className="ss" dangerouslySetInnerHTML={{ __html: docs[c.key] }} />
              </article>
            ))}
          </>
        )}
      </div>
      {zoom && (
        <div className="v-zoom" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
          <button type="button" onClick={() => setZoom(null)}>Close</button>
          <img src={zoom.src} alt={zoom.alt} />
        </div>
      )}
      <div style={{ height: 'clamp(48px,6vw,80px)' }} />
      <NextCase to="hubspot" name="HubSpot" kicker="Leading at scale" />
    </div>
  );
};

const CaseStudyPage = () => {
  const id = new URLSearchParams(window.location.search).get('p') || 'vanta';
  if (id === 'hubspot') return <HubspotCase />;
  if (id === 'zillow') return <ZillowCase />;
  return <VantaCase />;
};

Object.assign(window, { CaseStudyPage, VantaCase, HubspotCase, ZillowCase });
