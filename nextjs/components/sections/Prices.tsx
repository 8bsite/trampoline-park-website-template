/** prices: five ticket-shaped passes with name, price and one line, plus two buttons (animation: scene:prices) */
export default function Prices() {
  return (
    <section id="prices" className="band" data-8b-section="prices" aria-labelledby="prices-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="pr__head">
          <h2 className="m-text-3 pr__title" id="prices-title" data-8b-motion="hop">Pick a pass</h2>
          <p className="m-text-5">Prices per jumper. Grip socks are £2.50 and yours to keep; spectators come in free.</p>
        </div>
        <ul className="pr__row" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="m-surface pr__pass">
            <h3 className="m-text-4">Hour Jump</h3>
            <p className="pr__price">£14</p>
            <p className="m-text">Sixty minutes, every zone, any day.</p>
          </li>
          <li className="m-surface pr__pass">
            <h3 className="m-text-4">Long Jump</h3>
            <p className="pr__price">£18</p>
            <p className="m-text">Ninety minutes, for people who don't want to go home.</p>
          </li>
          <li className="m-surface pr__pass">
            <h3 className="m-text-4">Little Hops</h3>
            <p className="pr__price">£8.50</p>
            <p className="m-text">Under 5s on weekday mornings; one grown-up jumps free.</p>
          </li>
          <li className="m-surface pr__pass">
            <h3 className="m-text-4">Glow Night</h3>
            <p className="pr__price">£16</p>
            <p className="m-text">Friday and Saturday evenings, two and a half hours, 13+.</p>
          </li>
          <li className="m-surface pr__pass">
            <h3 className="m-text-4">Frequent Flyer</h3>
            <p className="pr__price">£29<span className="m-text-6"> a month</span></p>
            <p className="m-text">Unlimited Open Jump and a guest pass every month.</p>
          </li>
        </ul>
        <div className="pr__foot">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a jump</span>
          </a>
          {" "}
          <a className="m-link" href="#parties">Party prices</a>
        </div>
      </div>
    </section>
  );
}
