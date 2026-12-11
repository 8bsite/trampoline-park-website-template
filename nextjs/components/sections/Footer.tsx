import type { CSSProperties } from 'react';

/** footer: links, address and phone, copyright with the Design: 8B credit, a giant outlined HOPLA wordmark with three round photos (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="ft__top">
          <nav className="ft__links" aria-label="Footer">
            <a className="m-link" href="#zones">Zones</a>
            {" "}
            <a className="m-link" href="#sessions">Sessions</a>
            {" "}
            <a className="m-link" href="#parties">Parties</a>
            {" "}
            <a className="m-link" href="#prices">Prices</a>
            {" "}
            <a className="m-link" href="#contact">Find us</a>
          </nav>
          <p className="m-text-6">Unit 3, Furnace Yard, Sheffield S3 · <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a></p>
        </div>
        <div className="ft__meta">
          <p className="m-text-6">© 2026 Hopla Trampoline Park Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p className="m-text-6">Grip socks on, phones away, feet first.</p>
        </div>
        <div className="ft__mark-wrap">
          <p className="ft__mark m-text-2" style={{ '--len': "5" } as CSSProperties} data-8b-split="chars">Hopla</p>
          <figure className="m-disc ft__disc ft__disc--1">
            <img src="https://images.unsplash.com/photo-1748498311046-9709d51693ac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Zm9hbSUyMGJsb2Nrc3xlbnwxfDB8fHwxNzkxNDAxMjY0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="" width="7680" height="4320" loading="lazy" />
          </figure>
          <figure className="m-disc ft__disc ft__disc--2">
            <img src="https://images.unsplash.com/photo-1634788699036-dc0d8cff7aca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8anVtcGluZyUyMGZpdG5lc3MlMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDAxMjY1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" alt="" width="4046" height="2697" loading="lazy" />
          </figure>
          <figure className="m-disc ft__disc ft__disc--3">
            <img src="https://images.unsplash.com/photo-1634788699036-32a5ef83a8c8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8anVtcGluZyUyMGZpdG5lc3MlMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDAxMjY1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=220&q=60" alt="" width="3456" height="2304" loading="lazy" />
          </figure>
        </div>
      </div>
    </footer>
  );
}
