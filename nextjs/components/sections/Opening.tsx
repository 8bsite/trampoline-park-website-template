import type { CSSProperties } from 'react';

/** opening: first screen: one giant word with a photo of a jumper in front, wordmark, two stickers, two short texts; then a red panel with heading, button and three tilted photos (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__stage">
        <h1 className="op__title" id="opening-title">
          <span className="op__title-in m-text-2" style={{ '--len': "6" } as CSSProperties}>Bounce</span>
          <span className="sr-only"> at Hopla, the trampoline park in Sheffield</span>
        </h1>
        <div className="op__jumper">
          <div className="op__pop">
            <div className="op__bob" data-loop="">
              <img className="op__img" src="https://images.unsplash.com/photo-1611596534346-94839c5622ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8anVtcGluZyUyMG1pZCUyMGFpcnxlbnwxfDB8fHwxNzkxNDAxMjA5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60" alt="A boy in a white shirt mid-jump, arms and legs thrown wide, laughing" width="4441" height="3319" fetchPriority="high" />
            </div>
          </div>
        </div>
        <p className="op__logo m-text-7">Hopla</p>
        <div className="op__sticker op__sticker--1">
          <span className="op__sticker-in">
            <span className="m-badge op__wob" data-loop="">Open 7 days</span>
          </span>
        </div>
        <div className="op__sticker op__sticker--2">
          <span className="op__sticker-in">
            <span className="m-badge-2 op__wob" data-loop="">Ages 3 to 93</span>
          </span>
        </div>
        <div className="op__col op__col--l">
          <p className="m-text">Sixty-two linked trampolines, a foam pit the size of a swimming pool and a ninja wall that starts easy and ends rude, all inside an old Sheffield steel shed.</p>
          <div className="op__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a jump</span>
            </a>
            {" "}
            <a className="m-link" href="#prices">See prices</a>
          </div>
        </div>
        <div className="op__col op__col--r">
          <p className="m-text">Pull on our red grip socks, pick a session and find out how long you can stay up there. Late nights on Fridays and Saturdays.</p>
        </div>
      </div>
      <div className="op__bed">
        <svg className="m-wave op__wave" data-wave-base="16" data-wave-amp="6" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0,100 L0,19.4 L25,20.3 L50,21.0 L75,21.6 L100,21.9 L125,22.0 L150,21.9 L175,21.5 L200,21.0 L225,20.2 L250,19.3 L275,18.2 L300,17.1 L325,15.9 L350,14.8 L375,13.6 L400,12.6 L425,11.7 L450,11.0 L475,10.4 L500,10.1 L525,10.0 L550,10.1 L575,10.5 L600,11.0 L625,11.8 L650,12.7 L675,13.8 L700,14.9 L725,16.1 L750,17.2 L775,18.4 L800,19.4 L825,20.3 L850,21.0 L875,21.6 L900,21.9 L925,22.0 L950,21.9 L975,21.5 L1000,21.0 L1000,100 Z" />
        </svg>
        {" "}
        <div className="wrap op__bed-in">
          <div className="op__bed-copy">
            <h2 className="m-text-3 op__h2">Bounce first, think later</h2>
            <p className="m-text-5">From the toddler corner to the slam-dunk lanes, everything at Hopla is padded, coached and built for that bit where your stomach is still on the ground and the rest of you isn't.</p>
            {" "}
            <a className="m-btn-3" href="#zones">
              <span className="m-btn-3__label">See the zones</span>
            </a>
          </div>
          <ul className="op__fan" data-8b-items=":scope > li" data-8b-fixed="3">
            <li className="op__card" style={{ '--opening-li-op-card-rotate-from': "11deg" } as CSSProperties}>
              <div className="op__card-in">
                <figure className="m-frame op__frame">
                  <img src="https://images.unsplash.com/photo-1642932163549-3af44da6017f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dHJhbXBvbGluZSUyMGp1bXB8ZW58MXwxfHx8MTc5MTQwMTE4OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A young man upside down in a back flip above an orange and blue trampoline" width="3839" height="5756" loading="lazy" />
                </figure>
                <span className="m-badge">Back flips welcome</span>
              </div>
            </li>
            <li className="op__card" style={{ '--opening-li-op-card-rotate-from': "-3deg" } as CSSProperties}>
              <div className="op__card-in">
                <figure className="m-frame op__frame">
                  <img src="https://images.unsplash.com/photo-1543816954-1e9d3d4ba69d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGtpZHMlMjB0cmFtcG9saW5lfGVufDF8MHx8fDE3OTE0MDExOTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="A girl turning a somersault high above a trampoline" width="3637" height="2433" loading="lazy" style={{ objectPosition: "62% 50%" }} />
                </figure>
                <span className="m-badge-2">Six zones</span>
              </div>
            </li>
            <li className="op__card" style={{ '--opening-li-op-card-rotate-from': "-13deg" } as CSSProperties}>
              <div className="op__card-in">
                <figure className="m-frame op__frame">
                  <img src="https://images.unsplash.com/photo-1664919186744-971bb64b1e90?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG9kZGxlciUyMHBsYXlpbmclMjBzb2Z0JTIwcGxheXxlbnwxfDB8fHwxNzkxNDAxMjA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="A small girl sinking into soft blue and yellow foam blocks" width="6000" height="4000" loading="lazy" />
                </figure>
                <span className="m-badge">Soft landings</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
