/** faq: questions and answers (native <details>) next to a heading and a phone line (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" className="band" data-8b-section="faq" aria-labelledby="faq-title">
      <svg className="m-wave" data-8b-motion="twang" data-8b-enter="100%" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0,100 L0,60.2 L25,62.9 L50,65.1 L75,66.7 L100,67.7 L125,68.0 L150,67.6 L175,66.6 L200,64.9 L225,62.6 L250,59.8 L275,56.7 L300,53.3 L325,49.8 L350,46.3 L375,42.9 L400,39.8 L425,37.1 L450,34.9 L475,33.3 L500,32.3 L525,32.0 L550,32.4 L575,33.4 L600,35.1 L625,37.4 L650,40.2 L675,43.3 L700,46.7 L725,50.2 L750,53.7 L775,57.1 L800,60.2 L825,62.9 L850,65.1 L875,66.7 L900,67.7 L925,68.0 L950,67.6 L975,66.6 L1000,64.9 L1000,100 Z" />
      </svg>
      {" "}
      <div className="wrap fq__grid">
        <div className="fq__head">
          <h2 className="m-text-3 fq__title" id="faq-title">Asked a lot</h2>
          <p className="m-text">Still stuck? Call us on <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>; somebody on the desk will know.</p>
        </div>
        <div className="fq__list">
          <span className="fq__mark" aria-hidden="true">?</span>
          {" "}
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">Do I need to book?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">Booking online is the only way to be sure of a slot, especially at weekends and in school holidays. Walk-ins are welcome when there is space.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">How old do you have to be?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">Little Hops is for under-fives with a grown-up. Open Jump suits ages five and up, Glow Night is 13 and up, and grown-ups can jump at any session.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">Do grown-ups have to jump?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">No. Spectators are free and the Landing café looks right over the main arena. Children under eight need a grown-up in the building.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">What should we wear?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">Comfortable clothes without zips, buckles or belts, plus our grip socks. Take off jewellery and empty your pockets into a free locker.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">Is there a waiver?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">Yes. Every jumper needs one, signed by a parent or carer if they are under 18. It takes two minutes online and lasts a year.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">Can we bring our own food?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">Only birthday cakes. The Landing serves hot food, snacks and drinks all day, and can cater for most allergies if you ask at the counter.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">Is Hopla accessible?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">There is step-free access to the café, the toilets and two of the courts, a quiet hour every Sunday at nine and free entry for carers.</p>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="m-text-5">Where do we park?</span>
              <span className="fq__icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq__a">Forty free spaces in Furnace Yard, and the Shalesmoor tram stop is a two-minute walk away.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
