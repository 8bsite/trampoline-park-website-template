/** league: ranking table of six results on a dark field, with heading, text, entry link and photo (demo: ninja wall times) (animation: scene:league) */
export default function League() {
  return (
    <section id="league" className="band" data-8b-section="league" aria-labelledby="league-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap lg__grid">
        <div className="lg__head">
          <h2 className="m-text-3 lg__title" id="league-title">Ninja Wall League</h2>
          <p className="m-text-5">Twelve obstacles against the clock. The table settles every Sunday night, and the fastest time of the month wins a year of free jumping.</p>
          {" "}
          <a className="m-link" href="#contact">Enter this month's league</a>
          {" "}
          <figure className="m-frame lg__photo">
            <img src="https://images.unsplash.com/photo-1730097248340-8d45cb8259f8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2JzdGFjbGUlMjBjb3Vyc2UlMjBjbGltYmluZ3xlbnwxfDF8fHwxNzkxNDAxMjA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="A tattooed man hauling himself up a steep metal climbing frame" width="4672" height="7008" loading="lazy" style={{ objectPosition: "50% 30%" }} />
          </figure>
        </div>
        <div className="lg__board">
          <p className="m-text-6 lg__caption">October, after four Sundays</p>
          <div className="lg__table">
            <ol className="lg__ranks" aria-hidden="true">
              <li className="m-text-4">1</li>
              <li className="m-text-4">2</li>
              <li className="m-text-4">3</li>
              <li className="m-text-4">4</li>
              <li className="m-text-4">5</li>
              <li className="m-text-4">6</li>
            </ol>
            <ol className="lg__rows" data-8b-items=":scope > li" aria-label="This month's six fastest times" data-8b-fixed="6">
              <li className="m-surface lg__row" data-week="3">
                <span className="m-text-4 lg__name">Maisie R.</span>
                <span className="m-text-6 lg__group">Under 12</span>
                <span className="m-text-4 lg__time">41.82 s</span>
              </li>
              <li className="m-surface lg__row" data-week="1">
                <span className="m-text-4 lg__name">Dev P.</span>
                <span className="m-text-6 lg__group">Adults</span>
                <span className="m-text-4 lg__time">42.10 s</span>
              </li>
              <li className="m-surface lg__row" data-week="5">
                <span className="m-text-4 lg__name">Tomasz K.</span>
                <span className="m-text-6 lg__group">Adults</span>
                <span className="m-text-4 lg__time">43.57 s</span>
              </li>
              <li className="m-surface lg__row" data-week="2">
                <span className="m-text-4 lg__name">Ruby A.</span>
                <span className="m-text-6 lg__group">12 to 16</span>
                <span className="m-text-4 lg__time">44.03 s</span>
              </li>
              <li className="m-surface lg__row" data-week="6">
                <span className="m-text-4 lg__name">Kwame O.</span>
                <span className="m-text-6 lg__group">12 to 16</span>
                <span className="m-text-4 lg__time">45.66 s</span>
              </li>
              <li className="m-surface lg__row" data-week="4">
                <span className="m-text-4 lg__name">Lou B.</span>
                <span className="m-text-6 lg__group">Adults</span>
                <span className="m-text-4 lg__time">46.20 s</span>
              </li>
            </ol>
          </div>
          <p className="m-text lg__note">Rows start in last Sunday's order and slide to this week's. Times are the best single run of the month.</p>
        </div>
      </div>
    </section>
  );
}
