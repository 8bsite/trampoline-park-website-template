/** parties: birthday parties: heading, text, price line, button, and a five-step route with numbered tilted photos (animation: scene:parties) */
export default function Parties() {
  return (
    <section id="parties" className="band" data-8b-section="parties" aria-labelledby="parties-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap">
        <div className="pt__head">
          <h2 className="m-text-3 pt__title" id="parties-title" data-8b-motion="hop">Birthday parties, sorted</h2>
          <div className="pt__intro">
            <p className="m-text-5">Ninety minutes of jumping with a host who knows every child's name by the end, then pizza and cake in a party room that isn't your living room.</p>
            <p className="m-text-6">From £19 per child · ten jumpers minimum · invitations included</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a party</span>
            </a>
          </div>
        </div>
        <div className="pt__route">
          <svg className="pt__path" viewBox="0 0 1000 1560" aria-hidden="true" focusable="false">
            <path className="pt__dash" d="M220,127.5 C313.3,175.8 766.7,317.5 780,417.5 C793.3,517.5 296.7,629.2 300,727.5 C303.3,825.8 783.3,909.2 800,1007.5 C816.7,1105.8 466.7,1265.8 400,1317.5" />
            <path className="pt__trail" d="M220,127.5 C313.3,175.8 766.7,317.5 780,417.5 C793.3,517.5 296.7,629.2 300,727.5 C303.3,825.8 783.3,909.2 800,1007.5 C816.7,1105.8 466.7,1265.8 400,1317.5" />
          </svg>
          {" "}
          <ol className="pt__stops" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="pt__stop">
              <div className="pt__pop">
                <figure className="m-frame pt__photo">
                  <img src="https://images.unsplash.com/photo-1756621716318-9eec89d42715?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjN8fGtpZHMlMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8MHx8fDE3OTE0MDEyMTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Two small children standing in front of a pastel balloon arch" width="6000" height="4000" loading="lazy" />
                </figure>
              </div>
              <div className="pt__cap">
                <p className="m-text-4"><span className="pt__num">1</span> Arrive</p>
                <p className="m-text">Your host meets you at the door with balloons, a table with your name on it and red grip socks for every guest.</p>
              </div>
            </li>
            <li className="pt__stop">
              <div className="pt__pop">
                <figure className="m-frame pt__photo">
                  <img src="https://images.unsplash.com/photo-1543874512-d68ca3efea69?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8a2lkcyUyMHRyYW1wb2xpbmV8ZW58MXwwfHx8MTc5MTQwMTE5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A boy turning a front flip over a trampoline while a girl watches" width="3637" height="2433" loading="lazy" />
                </figure>
              </div>
              <div className="pt__cap">
                <p className="m-text-4"><span className="pt__num">2</span> Jump</p>
                <p className="m-text">An hour on the courts with a coach of your own: games, a foam pit challenge and a slam-dunk contest for the birthday star.</p>
              </div>
            </li>
            <li className="pt__stop">
              <div className="pt__pop">
                <figure className="m-frame pt__photo">
                  <img src="https://images.unsplash.com/photo-1615445565741-c60a9edd393f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGtpZHMlMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8MHx8fDE3OTE0MDEyMTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="A grinning boy in a party hat and bow tie between balloons and tinsel" width="4774" height="3437" loading="lazy" style={{ objectPosition: "40% 40%" }} />
                </figure>
              </div>
              <div className="pt__cap">
                <p className="m-text-4"><span className="pt__num">3</span> Party room</p>
                <p className="m-text">Pizza, squash, fruit and paper hats. The room is yours for forty-five minutes and the mess is ours.</p>
              </div>
            </li>
            <li className="pt__stop">
              <div className="pt__pop">
                <figure className="m-frame pt__photo">
                  <img src="https://images.unsplash.com/photo-1650584997985-e713a869ee77?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fGtpZHMlMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8MHx8fDE3OTE0MDEyMTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A girl leaning in to blow out the candles on a chocolate cake" width="5184" height="3456" loading="lazy" />
                </figure>
              </div>
              <div className="pt__cap">
                <p className="m-text-4"><span className="pt__num">4</span> Cake</p>
                <p className="m-text">Bring your own or order ours. We dim the lights, the whole room sings and the candles go out on the first blow.</p>
              </div>
            </li>
            <li className="pt__stop">
              <div className="pt__pop">
                <figure className="m-frame pt__photo">
                  <img src="https://images.unsplash.com/photo-1552117569-d955325e2a22?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fGtpZHMlMjBiaXJ0aGRheSUyMHBhcnR5fGVufDF8MHx8fDE3OTE0MDEyMTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A girl seen from behind looking up at a pink balloon" width="6000" height="4000" loading="lazy" />
                </figure>
              </div>
              <div className="pt__cap">
                <p className="m-text-4"><span className="pt__num">5</span> Home time</p>
                <p className="m-text">Every guest leaves with a party bag, a balloon and a story about the flip they nearly did.</p>
              </div>
            </li>
          </ol>
          <div className="pt__ball" aria-hidden="true">
            <span className="pt__ball-in" />
          </div>
        </div>
      </div>
    </section>
  );
}
