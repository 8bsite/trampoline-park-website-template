import type { CSSProperties } from 'react';

/** zones: list of six activity zones in a zig-zag: big name, one line, age sticker, round photo (demo: trampoline zones) (animation: scene:zones) */
export default function Zones() {
  return (
    <section id="zones" className="band" data-8b-section="zones" aria-labelledby="zones-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap">
        <h2 className="m-text-2 zn__title" id="zones-title">One roof, six ways off the ground</h2>
        <p className="m-text-5 zn__lead" data-8b-motion="hop">Every zone has its own coach, its own rules and its own kind of noise. Your wristband moves you between them for as long as your session lasts.</p>
        <ol className="zn__list" data-8b-items=":scope > li">
          <li className="zn__row">
            <figure className="m-disc zn__disc">
              <img src="https://images.unsplash.com/photo-1751235604534-f07bf076d690?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2lkcyUyMHRyYW1wb2xpbmV8ZW58MXwwfHx8MTc5MTQwMTE5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="Rows of black trampolines framed by blue and orange padding in an indoor hall" width="5472" height="3648" loading="lazy" />
            </figure>
            <div className="zn__body">
              <h3 className="m-text-4 zn__name">Free Jump Arena</h3>
              <p className="m-text">Forty linked beds and angled walls you can run up. The main hall, the loudest room, the one everybody starts in.</p>
              {" "}
              <span className="m-badge zn__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "-18deg", '--sticker-rotate-to': "-4deg", '--sticker-delay': "0s" } as CSSProperties}>All ages</span>
            </div>
          </li>
          <li className="zn__row">
            <figure className="m-disc zn__disc">
              <img src="https://images.unsplash.com/photo-1751235600651-94bbbeb29567?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a2lkcyUyMHRyYW1wb2xpbmV8ZW58MXwwfHx8MTc5MTQwMTE5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A long foam pit full of blue blocks beside an obstacle wall" width="5472" height="3648" loading="lazy" style={{ objectPosition: "30% 60%" }} />
            </figure>
            <div className="zn__body">
              <h3 className="m-text-4 zn__name">Foam Pit</h3>
              <p className="m-text">Nine thousand foam blocks, deep enough to swallow a grown-up. Practise the flip here first; nobody is watching, honestly.</p>
              {" "}
              <span className="m-badge-2 zn__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "8deg", '--sticker-rotate-to': "-4deg", '--sticker-delay': "0.08s" } as CSSProperties}>Ages 6+</span>
            </div>
          </li>
          <li className="zn__row">
            <figure className="m-disc zn__disc">
              <img src="https://images.unsplash.com/photo-1572432421951-3e4c629d57a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHRyYW1wb2xpbmUlMjBqdW1wfGVufDF8MXx8fDE3OTE0MDExODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A man crouched mid-bounce in front of a blue wall of numbered light-up targets" width="4000" height="6000" loading="lazy" style={{ objectPosition: "50% 30%" }} />
            </figure>
            <div className="zn__body">
              <h3 className="m-text-4 zn__name">Target Wall</h3>
              <p className="m-text">A wall of light-up targets. Hit them mid-bounce before they go dark; the scoreboard remembers your name.</p>
              {" "}
              <span className="m-badge zn__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "-18deg", '--sticker-rotate-to': "-4deg", '--sticker-delay': "0.16s" } as CSSProperties}>Ages 7+</span>
            </div>
          </li>
          <li className="zn__row">
            <figure className="m-disc zn__disc">
              <img src="https://images.unsplash.com/photo-1779831910104-9ddc66d221f5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2JzdGFjbGUlMjBjb3Vyc2UlMjBjbGltYmluZ3xlbnwxfDF8fHwxNzkxNDAxMjA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A woman in a red top climbing a steep metal obstacle" width="3300" height="4943" loading="lazy" style={{ objectPosition: "50% 40%" }} />
            </figure>
            <div className="zn__body">
              <h3 className="m-text-4 zn__name">Ninja Wall</h3>
              <p className="m-text">Twelve obstacles, one stopwatch and a padded floor for when your grip gives up. The fastest times go on the league table.</p>
              {" "}
              <span className="m-badge-2 zn__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "8deg", '--sticker-rotate-to': "-4deg", '--sticker-delay': "0s" } as CSSProperties}>Ages 8+</span>
            </div>
          </li>
          <li className="zn__row">
            <figure className="m-disc zn__disc">
              <img src="https://images.unsplash.com/photo-1728941803861-fbd61eaa2b3e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFza2V0YmFsbCUyMGR1bmt8ZW58MXwxfHx8MTc5MTQwMTIwNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A player flying towards the hoop with the ball raised for a dunk" width="2500" height="3327" loading="lazy" style={{ objectPosition: "40% 30%" }} />
            </figure>
            <div className="zn__body">
              <h3 className="m-text-4 zn__name">Slam Lanes</h3>
              <p className="m-text">Three trampoline runways that end at hoops of three heights. Everyone dunks here, even the shortest person in your group.</p>
              {" "}
              <span className="m-badge zn__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "-18deg", '--sticker-rotate-to': "-4deg", '--sticker-delay': "0.08s" } as CSSProperties}>Ages 6+</span>
            </div>
          </li>
          <li className="zn__row">
            <figure className="m-disc zn__disc">
              <img src="https://images.unsplash.com/photo-1637672961082-29e47a7632a0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHRyYW1wb2xpbmUlMjBqdW1wfGVufDF8MXx8fDE3OTE0MDExODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A toddler sitting on a trampoline playing with two small balls" width="2000" height="2992" loading="lazy" style={{ objectPosition: "50% 70%" }} />
            </figure>
            <div className="zn__body">
              <h3 className="m-text-4 zn__name">Little Hops</h3>
              <p className="m-text">A quieter corner of small beds, soft walls and slow music, kept for the under-fives and the grown-ups holding their hands.</p>
              {" "}
              <span className="m-badge-2 zn__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "8deg", '--sticker-rotate-to': "-4deg", '--sticker-delay': "0.16s" } as CSSProperties}>Under 5s</span>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
