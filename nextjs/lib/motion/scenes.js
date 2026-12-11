// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const jumper = section.querySelector('.op__jumper');
    const wave = section.querySelector('.op__wave');
    const bed = section.querySelector('.op__bed');
    const fan = section.querySelector('.op__fan');
    const cards = [...fan.querySelectorAll(':scope > li')];
    if (!jumper || !wave || !bed) throw new Error('opening: missing jumper, wave or bed');
    motionKit.measure(() => {
      const edge = wave.getBoundingClientRect().height, foot = jumper.offsetTop + jumper.offsetHeight;
      const contact = p => Math.max(-30, bed.offsetTop + edge * .16 - p * innerHeight * 1.05 - foot);
      motionKit.set(jumper, { '--opening-drop': `${contact(.2)}px`, '--opening-press': `${contact(.31) + edge * .5}px` });
      motionKit.set(fan, { '--opening-fan-y': `${fan.offsetHeight * .18}px` });
      cards.forEach(card => motionKit.set(card, { '--opening-card-x': `${fan.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2)}px` }));
    });
  });

  // scene-script:zones
  motionKit.scene('zones', () => {
    const section = document.getElementById('zones');
    const rows = [...section.querySelectorAll('.zn__row')];
    const discs = rows.map(row => row.querySelector('.zn__disc'));
    const names = rows.map(row => row.querySelector('.zn__name'));
    const bodies = rows.map(row => row.querySelector('.zn__body'));
    if (!rows.length || [...discs, ...names, ...bodies].some(node => !node)) throw new Error('zones: every row needs a disc, a name and a body');
    let rest = [], lifts = [], origin = { x: 0, y: 0 }, lines = [];
    const centre = element => {
      let x = 0, y = 0, node = element;
      while (node && node !== section) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      return { x: x + element.offsetWidth / 2, y: y + element.offsetHeight / 2 };
    };
    const bodyCentre = i => centre(bodies[i]).y - centre(rows[i]).y + rows[i].offsetHeight / 2;
    const landAt = i => innerHeight * .64 - bodyCentre(i);
    const leaveAt = i => {
      if (!i) return innerHeight * .95;
      const previous = bodyCentre(i - 1) - (rows[i].offsetTop - rows[i - 1].offsetTop);
      return Math.max(innerHeight * .36 - previous, landAt(i) + innerHeight * .14);
    };
    const layout = () => {
      let previous = origin;
      discs.forEach((disc, i) => {
        const top = rows[i].getBoundingClientRect().top, [leave, land] = lines[i];
        const p = Math.min(1, Math.max(0, (leave - top) / (leave - land))), home = rest[i];
        const x = (previous.x - home.x) * (1 - p);
        const y = (previous.y - home.y) * (1 - p) - lifts[i] * 4 * p * (1 - p);
        const squash = p > .9 && p < 1 ? Math.sin((p - .9) / .1 * Math.PI) : 0;
        motionKit.set(disc, { '--zones-x': `${x}px`, '--zones-y': `${y}px`, '--zones-sx': 1 + .16 * squash, '--zones-sy': 1 - .2 * squash });
        motionKit.set(names[i], { '--zones-lift': `${8 * squash}px`, '--zones-squash': 1 - .12 * squash });
        previous = { x: home.x + x, y: home.y + y };
      });
    };
    motionKit.measure(() => {
      rest = discs.map(centre);
      lifts = rows.map(row => Math.max(70, row.offsetHeight * .35));
      origin = { x: -discs[0].offsetWidth * .7, y: rest[0].y - rows[0].offsetHeight * .6 };
      lines = rows.map((row, i) => [Math.round(leaveAt(i)), Math.round(landAt(i))]);
    });
    motionKit.track(section, 'top 100%', 'bottom 0%', layout);
  });

  // scene-script:parties
  motionKit.scene('parties', () => {
    const section = document.getElementById('parties');
    const route = section.querySelector('.pt__route');
    const list = section.querySelector('.pt__stops');
    const ball = section.querySelector('.pt__ball');
    const ballIn = section.querySelector('.pt__ball-in');
    const path = section.querySelector('.pt__dash');
    const trail = section.querySelector('.pt__trail');
    const pops = [...list.children].map(stop => stop.querySelector('.pt__pop'));
    if (!route || !ball || !ballIn || !path || !trail || pops.length < 2 || pops.some(pop => !pop)) throw new Error('parties: missing route, ball or stops');
    const wide = matchMedia('(min-width: 901px)');
    const hops = pops.length - 1, length = hops + .25;
    const within = element => {
      let x = 0, y = 0, node = element;
      while (node && node !== route) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      return { x: x + element.offsetWidth / 2, y: y + element.offsetHeight / 2 };
    };
    const out1 = t => 1 - (1 - t) ** 2, out2 = t => 1 - (1 - t) ** 3, in2 = t => t ** 3;
    const back = t => (t - 1) ** 2 * (4 * (t - 1) + 3) + 1;
    const mix = (a, b, t) => a + (b - a) * t;
    let total = 0, fractions = [], place = null, ys = [], listTop = 0, listHeight = 1;
    const measure = () => {
      if (wide.matches) {
        total = path.getTotalLength();
        const box = path.ownerSVGElement.viewBox.baseVal;
        const samples = Array.from({ length: 401 }, (_, i) => { const p = path.getPointAtLength(total * i / 400); return { f: i / 400, x: p.x, y: p.y }; });
        fractions = pops.map(pop => {
          const c = within(pop), vx = c.x / route.offsetWidth * box.width, vy = c.y / route.offsetHeight * box.height;
          return samples.reduce((best, s) => ((s.x - vx) ** 2 + (s.y - vy) ** 2 < (best.x - vx) ** 2 + (best.y - vy) ** 2 ? s : best)).f;
        });
        const matrix = path.getScreenCTM(), frame = route.getBoundingClientRect();
        place = point => ({ x: matrix.a * point.x + matrix.c * point.y + matrix.e - frame.left, y: matrix.b * point.x + matrix.d * point.y + matrix.f - frame.top });
      } else {
        ys = pops.map(pop => within(pop).y);
        listTop = within(list).y - list.offsetHeight / 2;
        listHeight = list.offsetHeight;
      }
    };
    const render = progress => {
      const t = progress * length, hop = Math.min(hops - 1, Math.floor(t)), u = Math.min(1, t - hop);
      const arc = u < .5 ? out2(u / .5) : 1 - in2((u - .5) / .5);
      const landing = Math.min(hops, Math.floor(t)), since = t - landing;
      let sx = 1, sy = 1;
      if (landing >= 1 && since < .05) { const k = out1(since / .05); sx = mix(1, 1.25, k); sy = mix(1, .7, k); }
      else if (landing >= 1 && since < .19) { const k = back((since - .05) / .14); sx = mix(1.25, 1, k); sy = mix(.7, 1, k); }
      pops.forEach((pop, i) => {
        const d = t - i;
        const scale = !i || d < 0 || d >= .25 ? 1 : d < .05 ? mix(1, 1.08, out1(d / .05)) : mix(1.08, 1, back((d - .05) / .2));
        motionKit.set(pop, { '--parties-pop': scale });
      });
      motionKit.set(ballIn, { '--parties-sx': sx, '--parties-sy': sy });
      if (wide.matches) {
        const f = mix(fractions[hop], fractions[hop + 1], u), point = place(path.getPointAtLength(total * f));
        motionKit.set(ball, { '--parties-x': `${point.x - ball.offsetWidth / 2}px`, '--parties-y': `${point.y - ball.offsetHeight / 2}px` });
        motionKit.set(ballIn, { '--parties-hop-x': '0px', '--parties-hop-y': `${-110 * arc}px` });
        motionKit.set(trail, { '--parties-dash': total, '--parties-gap': `${total * (1 - f)}px` });
      } else {
        const y = mix(ys[hop], ys[hop + 1], u);
        motionKit.set(ball, { '--parties-x': '0px', '--parties-y': `${y}px` });
        motionKit.set(ballIn, { '--parties-hop-x': `${26 * arc}px`, '--parties-hop-y': '0px' });
        motionKit.set(list, { '--trail': (y - listTop) / listHeight });
      }
    };
    motionKit.measure(measure);
    motionKit.track(route, 'top 65%', 'bottom 80%', progress => { if (wide.matches) render(progress); });
    motionKit.track(list, 'top 60%', 'bottom 70%', progress => { if (!wide.matches) render(progress); });
  });

  // scene-script:prices
  motionKit.scene('prices', () => {
    const row = document.getElementById('prices').querySelector('.pr__row');
    const passes = [...row.children];
    motionKit.measure(() => {
      const middle = (passes.length - 1) / 2;
      passes.forEach((pass, index) => motionKit.set(pass, {
        '--prices-x': `${row.offsetWidth / 2 - (pass.offsetLeft + pass.offsetWidth / 2)}px`,
        '--prices-y': `${-pass.offsetTop + Math.abs(index - middle) * 22 + 50}px`,
        '--prices-drop': `${index ? passes[index - 1].offsetTop - pass.offsetTop : 0}px`
      }));
    });
  });

  // scene-script:faq
  motionKit.scene('faq', () => {
    const list = document.getElementById('faq').querySelector('.fq__list');
    const mark = list.querySelector('.fq__mark');
    const items = [...list.querySelectorAll('.fq__item')];
    if (!mark || items.length < 2 || items.some(item => !item.querySelector('summary'))) throw new Error('faq: needs the mark and summaries');
    const out1 = t => 1 - (1 - t) ** 2, out2 = t => 1 - (1 - t) ** 3, in2 = t => t ** 3;
    const back = t => (t - 1) ** 2 * (4 * (t - 1) + 3) + 1;
    const mix = (a, b, t) => a + (b - a) * t;
    const length = items.length - .82;
    let offsets = [];
    motionKit.measure(() => {
      const centre = item => item.offsetTop + item.querySelector('summary').offsetHeight / 2;
      offsets = items.map(item => centre(item) - centre(items[0]));
    });
    motionKit.track(list, 'top 50%', 'bottom 62%', progress => {
      const t = progress * length, i = Math.min(items.length - 1, Math.floor(t) + 1);
      const d = t - (i - 1), top = offsets[i - 1] - 50;
      const y = d < .42 ? mix(offsets[i - 1], top, out2(d / .42)) : mix(top, offsets[i], in2(Math.min(1, (d - .42) / .5)));
      let sx = 1, sy = 1;
      const land = Math.min(items.length - 1, Math.max(1, Math.round(t))), since = t - (land - .08);
      if (since >= 0 && since < .06) { const k = out1(since / .06); sx = mix(1, 1.2, k); sy = mix(1, .72, k); }
      else if (since >= .06 && since < .26) { const k = back((since - .06) / .2); sx = mix(1.2, 1, k); sy = mix(.72, 1, k); }
      motionKit.set(mark, { '--faq-y': `${y}px`, '--faq-sx': sx, '--faq-sy': sy });
    });
  });

  // scene-script:footer
  motionKit.scene('footer', () => {
    const wrap = document.getElementById('footer').querySelector('.ft__mark-wrap');
    const mark = wrap.querySelector('.ft__mark');
    const discs = wrap.querySelectorAll('.ft__disc').length;
    motionKit.measure(() => {
      const letters = mark.querySelectorAll('.c').length || [...mark.textContent.replace(/\s+/g, '')].length;
      motionKit.set(wrap, { '--footer-top': `${wrap.offsetTop}px`, '--footer-d': Math.max((letters - 1) * .13 + .59, .08 + (discs - 1) * .18 + .45) });
    });
  });
}
