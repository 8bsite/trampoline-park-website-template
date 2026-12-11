/** sessions: timetable of five sessions as tickets: time, name, text, ages, photo (ground turns from morning yellow to night) (animation: scene:sessions) */
export default function Sessions() {
  return (
    <section id="sessions" className="band" data-8b-section="sessions" aria-labelledby="sessions-title">
      <svg className="m-wave ss__wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap ss__grid">
        <div className="ss__head">
          <h2 className="m-text-3 ss__title" id="sessions-title">One shed, five crowds</h2>
        </div>
        <div className="ss__main">
          <p className="m-text-5 ss__lead">The same trampolines feel different at half nine in the morning and half nine at night. Pick the crowd that suits you; the day runs from top to bottom.</p>
          <ol className="ss__list" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="m-surface ss__ticket">
              <figure className="ss__photo">
                <img src="https://images.unsplash.com/photo-1654881609317-c3c7d43601c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dG9kZGxlciUyMHBsYXlpbmclMjBzb2Z0JTIwcGxheXxlbnwxfDB8fHwxNzkxNDAxMjA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A small boy peeking out from a pile of big red, yellow, blue and green soft blocks" width="4702" height="3135" loading="lazy" />
              </figure>
              <div className="ss__info">
                <p className="m-text-6 ss__time">Weekdays · 9:30 to 12:00</p>
                <h3 className="m-text-4">Little Hops</h3>
                <p className="m-text">Toddler mornings with small beds, bubbles and a slower song list. One grown-up jumps free with every child under five.</p>
                <p className="m-text-6 ss__age">Under 5s with a grown-up</p>
              </div>
            </li>
            <li className="m-surface ss__ticket">
              <figure className="ss__photo">
                <img src="https://images.unsplash.com/photo-1733997058064-9543cada4754?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkcyUyMHRyYW1wb2xpbmV8ZW58MXwwfHx8MTc5MTQwMTE5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A little girl landing on her hands on a trampoline while her older sister bounces behind her" width="4501" height="3376" loading="lazy" />
              </figure>
              <div className="ss__info">
                <p className="m-text-6 ss__time">Every day · 12:00 to 16:00</p>
                <h3 className="m-text-4">Open Jump</h3>
                <p className="m-text">The whole park, every zone open, coaches on every court. Book an hour or ninety minutes and move between zones as you like.</p>
                <p className="m-text-6 ss__age">Ages 5 and up</p>
              </div>
            </li>
            <li className="m-surface ss__ticket">
              <figure className="ss__photo">
                <img src="https://images.unsplash.com/photo-1633465623068-c34e257706c8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZnJpZW5kcyUyMGxhdWdoaW5nJTIwdGVlbmFnZXJzfGVufDF8MHx8fDE3OTE0MDEyNjd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A group of teenagers in black hoodies pulling faces for the camera" width="6000" height="4000" loading="lazy" />
              </figure>
              <div className="ss__info">
                <p className="m-text-6 ss__time">Weekdays · 16:00 to 18:30</p>
                <h3 className="m-text-4">After School</h3>
                <p className="m-text">Homework can wait. Dodgeball leagues on Mondays, ninja coaching on Wednesdays, open courts the rest of the week.</p>
                <p className="m-text-6 ss__age">Ages 7 to 16</p>
              </div>
            </li>
            <li className="m-surface ss__ticket">
              <figure className="ss__photo">
                <img src="https://images.unsplash.com/photo-1637666249580-a0bef8943587?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8anVtcGluZyUyMGZpdG5lc3MlMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDAxMjY1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Four people leaping together in a bright fitness studio" width="5581" height="3721" loading="lazy" />
              </figure>
              <div className="ss__info">
                <p className="m-text-6 ss__time">Tue and Thu · 18:45 to 19:30</p>
                <h3 className="m-text-4">Rebound</h3>
                <p className="m-text">Forty-five minutes of trampoline cardio set to loud music, for grown-ups. You will laugh, you will sweat, you will book the next one.</p>
                <p className="m-text-6 ss__age">Adults 16+</p>
              </div>
            </li>
            <li className="m-surface ss__ticket ss__ticket--glow">
              <figure className="ss__photo">
                <img src="https://images.unsplash.com/photo-1768885515007-160a49b6635e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bmVvbiUyMHBhcnR5JTIwZGFuY2luZ3xlbnwxfDB8fHwxNzkxNDAxMjY2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Silhouettes of people in a room lit blue and pink by neon tubes" width="5952" height="3968" loading="lazy" />
              </figure>
              <div className="ss__info">
                <p className="m-text-6 ss__time">Fri and Sat · 19:30 to 22:00</p>
                <h3 className="m-text-4">Glow Night</h3>
                <p className="m-text">The lights go down, the beds glow and the DJ turns it up. Teens and adults only, with coaches on every court.</p>
                <p className="m-text-6 ss__age">Ages 13 and up</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
