import type { CSSProperties } from 'react';

/** landing: on-site café: wide photo, round coffee photo, sticker, text, short price list */
export default function Landing() {
  return (
    <section id="landing" className="band" data-8b-section="landing" aria-labelledby="landing-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap ld__grid">
        <div className="ld__pics">
          <figure className="m-frame ld__hall">
            <img src="https://images.unsplash.com/photo-1751235641041-d5037f5ceb87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2lkcyUyMHRyYW1wb2xpbmV8ZW58MXwwfHx8MTc5MTQwMTE5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="Long orange tables at the edge of an indoor trampoline hall with slides and courts behind" width="5472" height="3648" loading="lazy" />
          </figure>
          <figure className="m-disc ld__cup">
            <img src="https://images.unsplash.com/photo-1681838853984-697bbb001257?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGxhdHRlJTIwY29mZmVlJTIwY3VwfGVufDF8MXx8fDE3OTE0MDEyNjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A cappuccino with leaf latte art on a wooden table" width="3024" height="4032" loading="lazy" />
          </figure>
          {" "}
          <span className="m-badge-2 ld__tag" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.6", '--sticker-rotate-from': "-20deg", '--sticker-rotate-to': "-6deg", '--sticker-delay': "0s" } as CSSProperties}>Window seats</span>
        </div>
        <div className="ld__copy">
          <h2 className="m-text-3 ld__title" id="landing-title" data-8b-motion="hop">The Landing</h2>
          <p className="m-text-5" data-8b-motion="hop">A café for the people holding the coats. Proper coffee, hot food all day and a long window over the main arena, so you can wave without standing up.</p>
          <dl className="ld__menu" data-8b-items=":scope > div" data-8b-motion="hop">
            <div>
              <dt className="m-text">Flat white</dt>
              <dd className="m-text-6">£3.10</dd>
            </div>
            <div>
              <dt className="m-text">Hot chocolate with everything</dt>
              <dd className="m-text-6">£3.40</dd>
            </div>
            <div>
              <dt className="m-text">Cheese toastie</dt>
              <dd className="m-text-6">£5.20</dd>
            </div>
            <div>
              <dt className="m-text">Kids' pizza slice</dt>
              <dd className="m-text-6">£3.80</dd>
            </div>
            <div>
              <dt className="m-text">Frozen slushie</dt>
              <dd className="m-text-6">£2.60</dd>
            </div>
            <div>
              <dt className="m-text">Fruit pot</dt>
              <dd className="m-text-6">£2.20</dd>
            </div>
          </dl>
          <p className="m-text ld__note">Free Wi-Fi, a plug at every table, high chairs and a changing room next door. Spectators never pay to come in.</p>
        </div>
      </div>
    </section>
  );
}
