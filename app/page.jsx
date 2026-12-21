import Image from 'next/image';
const github = 'https://github.com/Jiayi-Eva-Wang';
const final = github + '/econ3916-final-project';
const midterm = github + '/econ3916-midterm-project';
const dashboard = 'https://econ3916-final-project-jfcxkurdfcm2qubcnvm79h.streamlit.app/';
const email = 'wang.j97@northeastern.edu';

function External({href,children}) {
  return <a className="external" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="out-arrow" aria-hidden="true" /></a>;
}
function Section({id,title,children}) {
  return <section id={id} className="section"><h2>{title}</h2><div className="section-content">{children}</div></section>;
}
export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="masthead">
      <div className="nav-inner">
        <a className="wordmark" href="#about">Jiayi Wang</a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#education">Education</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
    <main id="main" className="container">
      <section id="about" className="hero">
        <div className="hero-copy">
          <p className="affiliation">Northeastern University · Boston, MA</p>
          <h1>Jiayi Wang</h1>
          <p className="degree">Economics and Artificial Intelligence, BS</p>
          <div className="intro">
            <p>I am an undergraduate student at Northeastern University pursuing a B.S. in Economics and Artificial Intelligence. Before transferring to Northeastern, I studied Analytical Economics at the University of New Hampshire.</p>
            <p>My academic interests lie at the intersection of economics, data science, and artificial intelligence. I am particularly interested in applying econometric methods and machine learning to real-world economic and business problems.</p>
            <p>Through my coursework and academic projects, I continue to develop my skills in quantitative analysis, programming, statistical modeling, and data visualization.</p>
          </div>
          <div className="link-row"><a className="primary" href="#projects">Explore my projects <span aria-hidden="true">↓</span></a><a className="secondary" href={'mailto:' + email}>Email me</a><External href={github}>GitHub</External></div>
        </div>
        <figure className="portrait">
          <Image src="/portrait.webp" alt="Professional portrait of Jiayi Wang" width={1362} height={2048} priority sizes="(max-width: 700px) 180px, 250px" />
        </figure>
      </section>
      <Section id="education" title="Education">
        <article className="school"><div><h3>Northeastern University</h3><p>Bachelor of Science in Economics and Artificial Intelligence</p><p className="muted">Boston, MA</p></div><p className="date">Sep 2026 – Expected May 2029</p></article>
        <article className="school"><div><h3>University of New Hampshire</h3><p>Undergraduate studies in Analytical Economics</p><p className="muted">Durham, NH</p></div><p className="date">2024 – 2026</p></article>
      </Section>
      <Section id="projects" title="Selected Projects">
        <article className="project featured">
          <div className="project-heading"><p className="meta">ECON 3916 · Final Project · Fall 2026</p><h3>Predicting Used-Car Auction Prices</h3></div>
          <p className="finding">Gradient boosting outperformed ridge regression, achieving a test mean absolute error of <strong>$2,191.12</strong> and an R² of <strong>0.85</strong> across <strong>101,237</strong> held-out sales.</p>
          <p>I compared models using vehicle information available before bidding and chronological validation, then developed an interactive Streamlit dashboard to explore price estimates. The models use historical sales from 2014–2015 and require validation on recent auctions before current use.</p>
          <figure className="chart" aria-label="Test mean absolute error comparison. Ridge regression: 2,899.08 US dollars. Gradient boosting: 2,191.12 US dollars. Lower is better.">
            <figcaption>Test mean absolute error <span>USD · Lower is better</span></figcaption>
            <div className="chart-row"><span>Ridge regression</span><div className="track"><div className="bar ridge" style={{width:'100%'}} /></div><strong>$2,899.08</strong></div>
            <div className="chart-row"><span>Gradient boosting</span><div className="track"><div className="bar boost" style={{width:'75.5802%'}} /></div><strong>$2,191.12</strong></div>
          </figure>
          <p className="methods">Python · scikit-learn · Streamlit</p>
          <div className="link-row"><External href={final}>GitHub repository</External><External href={dashboard}>Interactive dashboard</External></div>
        </article>
        <article className="project">
          <p className="meta">ECON 3916 · Midterm Project · Fall 2026</p>
          <h3>Schooling and Earnings Across U.S. States, 2022–2024</h3>
          <p className="finding">Higher estimated average schooling was positively associated with median annual earnings across U.S. states in all three years.</p>
          <p>Using U.S. Census Bureau American Community Survey data, I estimated OLS models controlling for population size and median age, with robust standard errors and regression diagnostics. The findings represent state-level conditional associations, not causal effects or individual returns to schooling.</p>
          <p className="methods">Econometrics · OLS regression · Statistical inference</p>
          <div className="link-row"><External href={midterm}>GitHub repository</External><External href={midterm + '/blob/main/ECON%203916%20midterm-report.pdf'}>Research report</External></div>
        </article>
      </Section>
      <Section id="skills" title="Technical Skills">
        <dl className="skills">
          <div><dt>Programming</dt><dd>Python, Pyret</dd></div>
          <div><dt>Data analysis</dt><dd>pandas, NumPy</dd></div>
          <div><dt>Statistical methods</dt><dd>OLS regression, hypothesis testing</dd></div>
          <div><dt>Machine learning</dt><dd>Regression, classification, clustering</dd></div>
          <div><dt>Tools & platforms</dt><dd>Google Colab, Jupyter Notebook, GitHub, Streamlit</dd></div>
          <div><dt>Languages</dt><dd>Mandarin Chinese (native), English</dd></div>
        </dl>
        <h3 className="course-heading">Relevant coursework</h3>
        <dl className="skills coursework">
          <div><dt>Economics</dt><dd>Microeconomic Theory, Intermediate Macroeconomic Analysis</dd></div>
          <div><dt>Data Science &amp; Mathematics</dt><dd>Statistics and Machine Learning, Predictive Modeling, Business Analytics and Statistics, Calculus for Social Sciences</dd></div>
          <div><dt>Computer Science &amp; Information Systems</dt><dd>Introduction to Programming, Management Information Systems</dd></div>
        </dl>
      </Section>
      <Section id="contact" title="Contact">
        <p>For academic or professional inquiries, you can reach me by email or explore my work on GitHub.</p>
        <div className="contact-links"><a href={'mailto:' + email}>{email}</a><External href={github}>GitHub</External></div>
      </Section>
    </main>
    <footer><div className="footer-inner"><span>Jiayi Wang</span><a href="#about">Back to top ↑</a></div></footer>
  </>;
}
