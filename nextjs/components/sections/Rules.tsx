import type { CSSProperties } from 'react';

/** rules: red wall of five tilted rule stickers and one photo (house rules) */
export default function Rules() {
  return (
    <section id="rules" className="band" data-8b-section="rules" aria-labelledby="rules-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap">
        <h2 className="m-text-3 rl__title" id="rules-title" data-8b-motion="hop">House rules, short version</h2>
        <div className="rl__wall">
          <ul className="rl__list" data-8b-items=":scope > li">
            <li className="rl__rule" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.18", '--sticker-rotate-from': "-16.5deg", '--sticker-rotate-to': "-2.5deg", '--sticker-delay': "0s" } as CSSProperties}>
              <p className="m-text-4">Grip socks on</p>
              <p className="m-text">Ours are red, cost £2.50 and are yours to keep. Bare feet and normal socks slip.</p>
            </li>
            <li className="rl__rule" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.18", '--sticker-rotate-from': "14deg", '--sticker-rotate-to': "2deg", '--sticker-delay': "0.08s" } as CSSProperties}>
              <p className="m-text-4">One per bed</p>
              <p className="m-text">One jumper on each trampoline at a time. The coaches will remind you, loudly and kindly.</p>
            </li>
            <li className="rl__rule" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.18", '--sticker-rotate-from': "-16.5deg", '--sticker-rotate-to': "-2.5deg", '--sticker-delay': "0.16s" } as CSSProperties}>
              <p className="m-text-4">Flips with a coach</p>
              <p className="m-text">Somersaults only in the foam pit or with a coach watching. Everywhere else, feet first.</p>
            </li>
            <li className="rl__rule" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.18", '--sticker-rotate-from': "14deg", '--sticker-rotate-to': "2deg", '--sticker-delay': "0s" } as CSSProperties}>
              <p className="m-text-4">Pockets empty</p>
              <p className="m-text">Phones, keys and coins go in the free lockers. Trampoline springs eat them.</p>
            </li>
            <li className="rl__rule" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.18", '--sticker-rotate-from': "-16.5deg", '--sticker-rotate-to': "-2.5deg", '--sticker-delay': "0.08s" } as CSSProperties}>
              <p className="m-text-4">Waiver first</p>
              <p className="m-text">Every jumper needs a signed waiver. Do it online before you come and skip the queue.</p>
            </li>
          </ul>
          <figure className="m-frame rl__socks" data-8b-motion="sticker" style={{ '--sticker-scale-from': "1.18", '--sticker-rotate-from': "18deg", '--sticker-rotate-to': "6deg", '--sticker-delay': "0.16s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1580973757787-e22cdecb9cd5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c29ja3MlMjBmZWV0JTIwY29sb3JmdWx8ZW58MXwwfHx8MTc5MTQwMTI2OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1030&q=60" alt="Two feet in rainbow striped socks raised against a white background" width="5184" height="3456" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
