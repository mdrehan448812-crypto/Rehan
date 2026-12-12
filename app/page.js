export default function Home() {
  return (
<header className="site-header">
    <nav className="nav container" aria-label="Main navigation">
      <a className="brand" href="#home">MR<span>.</span></a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">German Skills</a>
        <a href="#teaching">Teaching</a>
        <a href="#contact">Contact</a>
      </div>
      <a className="nav-cta" href="#contact">Let's Connect <span>↗</span></a>
    </nav>
  </header>

  <main>
    <section className="hero container" id="home">
      <div className="hero-copy">
        <p className="eyebrow"><span className="dot"></span> GERMAN LANGUAGE TRAINER</p>
        <h1>Hallo! I'm<br /><span>Mohammad Rehan.</span></h1>
        <p className="hero-subtitle">Making German simple, practical and enjoyable.</p>
        <p className="intro">I help learners build confidence in German through clear explanations, useful vocabulary and practical speaking activities.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#contact">Get in touch <span>↗</span></a>
          <a className="text-link" href="#skills">Explore my German skills <span>↓</span></a>
        </div>
        <div className="quick-facts">
          <div><strong>1 Year</strong><span>Teaching experience</span></div>
          <div><strong>A1–A2</strong><span>Learning focus</span></div>
          <div><strong>Deutsch</strong><span>My speciality</span></div>
        </div>
      </div>
      <div className="hero-visual" aria-label="German language themed graphic">
        <div className="visual-top"><span>DEUTSCH</span><span>01 / 04</span></div>
        <div className="german-mark">Guten<br /><em>Tag!</em></div>
        <div className="speech speech-one">Wie geht's?</div>
        <div className="speech speech-two">Mir geht's gut!</div>
        <div className="flag"><i></i><i></i><i></i></div>
        <div className="visual-bottom">SPRACHE · KULTUR · VERBINDUNG</div>
      </div>
    </section>

    <section className="about section" id="about">
      <div className="container two-column">
        <div>
          <p className="eyebrow">01 — ABOUT ME</p>
          <h2>Language learning<br />opens <span>new doors.</span></h2>
        </div>
        <div className="about-copy">
          <p>I'm Mohammad Rehan, a German Language Trainer with one year of teaching experience. I enjoy helping beginners understand German step by step and use it in real-life situations.</p>
          <p>My approach combines grammar, pronunciation, vocabulary and speaking practice so that learners don't just study German — they start using it.</p>
          <div className="credential"><span className="credential-icon">DE</span><div><strong>German Language Qualification</strong><small>B2 Diploma in German · Osmania University, Hyderabad</small></div></div>
        </div>
      </div>
    </section>

    <section className="skills section container" id="skills">
      <p className="eyebrow">02 — GERMAN SKILLS</p>
      <div className="section-heading"><h2>Deutsch, <span>step by step.</span></h2><p>Building a strong foundation for confident communication.</p></div>
      <div className="skill-grid">
        <article className="skill-card"><span className="number">01</span><div className="skill-icon">ÄÖÜ</div><h3>Pronunciation</h3><p>German alphabet, sounds, umlauts and clear pronunciation practice.</p></article>
        <article className="skill-card"><span className="number">02</span><div className="skill-icon">A1</div><h3>Beginner German</h3><p>Greetings, introductions, numbers, everyday phrases and essential vocabulary.</p></article>
        <article className="skill-card"><span className="number">03</span><div className="skill-icon">Aa</div><h3>Grammar</h3><p>Articles, pronouns, sentence structure, verbs and basic tenses.</p></article>
        <article className="skill-card"><span className="number">04</span><div className="skill-icon">↗</div><h3>Speaking Practice</h3><p>Useful conversations, self-introductions and confidence-building activities.</p></article>
      </div>
    </section>

    <section className="teaching section" id="teaching">
      <div className="container teaching-layout">
        <div>
          <p className="eyebrow">03 — MY TEACHING APPROACH</p>
          <h2>Understand it.<br /><span>Practise it.</span><br />Speak it.</h2>
        </div>
        <div className="steps">
          <div className="step"><span>01</span><div><h3>Learn the basics</h3><p>Start with sounds, useful words and simple sentence patterns.</p></div></div>
          <div className="step"><span>02</span><div><h3>Understand the structure</h3><p>Make grammar easier with clear explanations and relatable examples.</p></div></div>
          <div className="step"><span>03</span><div><h3>Use German actively</h3><p>Practise through short conversations, exercises and everyday situations.</p></div></div>
        </div>
      </div>
    </section>

    <section className="contact section container" id="contact">
      <p className="eyebrow">04 — CONTACT</p>
      <div className="contact-panel">
        <div><h2>Let's talk<br /><span>Deutsch.</span></h2><p>Have a training opportunity, collaboration or learning enquiry? I'd be happy to connect.</p></div>
        <div className="contact-details">
          <a href="mailto:mdrehan448812@gmail.com"><small>EMAIL</small><strong>mdrehan448812@gmail.com ↗</strong></a>
          <a href="tel:+919621522150"><small>PHONE</small><strong>+91 96215 22150 ↗</strong></a>
          <a href="https://www.linkedin.com/in/mohammad-rehan-2a943526a" target="_blank" rel="noopener noreferrer"><small>LINKEDIN</small><strong>Connect professionally ↗</strong></a>
        </div>
      </div>
    </section>
  </main>

  <footer className="footer"><div className="container"><a className="brand" href="#home">MR<span>.</span></a><p>Mohammad Rehan · German Language Trainer</p><span>© 2026</span></div></footer>
  );
}
