/** airtime: full-width photo with a two-line statement held on screen while you scroll (animation: scene:airtime) */
export default function Airtime() {
  return (
    <section id="airtime" data-8b-section="airtime" aria-labelledby="airtime-title">
      <div className="at__hold">
        <div className="at__frame">
          <img className="at__img" src="https://images.unsplash.com/photo-1658081111999-7a79a3f6b0b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8anVtcGluZyUyMG1pZCUyMGFpcnxlbnwxfDB8fHwxNzkxNDAxMjA5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A man caught at the top of a leap against an orange evening sky" width="5634" height="3756" loading="lazy" />
          {" "}
          <div className="at__shade" aria-hidden="true" />
          {" "}
          <svg className="m-wave at__wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
          </svg>
          {" "}
          <div className="wrap at__copy">
            <h2 className="m-text-3 at__title" id="airtime-title"><span className="at__line">The best bit</span> <span className="at__line">is the middle</span></h2>
            <p className="m-text-5 at__text">Every jump has a moment when you have stopped going up and haven't started coming down. We built a whole shed around that moment.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
