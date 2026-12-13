export default function SpecialistCapability() {
  return (
    <section className="s w " id="capabilities">
      <div className="wrap">
        <div className="split rev">
          <div className="rv">
            <h2 className="h2">Specialist capability. Connected thinking.</h2>
            <p className="lead">Aeverion brings together specialist disciplines across the residential development journey.</p>
            <p>Each capability has a distinct role.</p>
            <p>Their greater value emerges when they operate with shared context and common objectives.</p>
          </div>
          <div className="rv">
            <div data-group="">
              <div className="discs" role="group" aria-label="Six capabilities">
                <button className="cd" data-i="0" aria-pressed="false" aria-label={'Strategy & Intelligence'}>
                  <span>01</span>
                  <b>Strategy</b>
                </button>
                <button className="cd" data-i="1" aria-pressed="false" aria-label={'Product & Design'}>
                  <span>02</span>
                  <b>Product</b>
                </button>
                <button className="cd on" data-i="2" aria-pressed="true" aria-label={'Brand & Marketing'}>
                  <span>03</span>
                  <b>Brand</b>
                </button>
                <button className="cd" data-i="3" aria-pressed="false" aria-label={'Sales & Distribution'}>
                  <span>04</span>
                  <b>Sales</b>
                </button>
                <button className="cd" data-i="4" aria-pressed="false" aria-label={'CRM & Customer Experience'}>
                  <span>05</span>
                  <b>CRM</b>
                </button>
                <button className="cd" data-i="5" aria-pressed="false" aria-label="Home Finance">
                  <span>06</span>
                  <b>Finance</b>
                </button>
              </div>
              <div className="det" aria-live="polite">
                <div data-p="0" hidden>
                  <div className="up">01 / Strategy &amp; Intelligence</div>
                  <h3>Establishing the context for better decisions.</h3>
                  <div className="chips">
                    <span>Market intelligence</span>
                    <span>Competitive mapping</span>
                    <span>Consumer insights</span>
                    <span>Demand assessment</span>
                    <span>Business planning</span>
                    <span>Pricing strategy</span>
                    <span>Performance intelligence</span>
                    <span>Management decision support</span>
                  </div>
                </div>
                <div data-p="1" hidden>
                  <div className="up">02 / Product &amp; Design</div>
                  <h3>Translating market understanding into product relevance.</h3>
                  <div className="chips">
                    <span>Product-market fit</span>
                    <span>Product strategy</span>
                    <span>Configuration and unit mix</span>
                    <span>Design inputs</span>
                    <span>Customer segmentation</span>
                    <span>Amenities strategy</span>
                    <span>Experience planning</span>
                    <span>Differentiation</span>
                  </div>
                </div>
                <div data-p="2">
                  <div className="up">03 / Brand &amp; Marketing</div>
                  <h3>Creating meaning and building market relevance.</h3>
                  <div className="chips">
                    <span>Positioning</span>
                    <span>Naming</span>
                    <span>Brand strategy</span>
                    <span>Identity</span>
                    <span>Development narrative</span>
                    <span>Communication strategy</span>
                    <span>Integrated campaigns</span>
                    <span>Digital marketing</span>
                    <span>Media</span>
                    <span>Launch strategy</span>
                  </div>
                </div>
                <div data-p="3" hidden>
                  <div className="up">04 / Sales &amp; Distribution</div>
                  <h3>Creating disciplined pathways from demand to conversion.</h3>
                  <div className="chips">
                    <span>Sales strategy</span>
                    <span>Sales operations</span>
                    <span>Channel partnerships</span>
                    <span>Inventory management</span>
                    <span>Pricing interventions</span>
                    <span>Lead management</span>
                    <span>Conversion management</span>
                    <span>Sales performance</span>
                  </div>
                </div>
                <div data-p="4" hidden>
                  <div className="up">05 / CRM &amp; Customer Experience</div>
                  <h3>Creating continuity throughout the customer relationship.</h3>
                  <div className="chips">
                    <span>CRM strategy</span>
                    <span>CRM systems and processes</span>
                    <span>Customer communication</span>
                    <span>Collections coordination</span>
                    <span>Lifecycle engagement</span>
                    <span>Relationship management</span>
                    <span>Handover experience</span>
                    <span>Post-sales engagement</span>
                  </div>
                </div>
                <div data-p="5" hidden>
                  <div className="up">06 / Home Finance</div>
                  <h3>Enabling a more connected path to purchase.</h3>
                  <div className="chips">
                    <span>Home-loan facilitation</span>
                    <span>Lender coordination</span>
                    <span>Buyer assistance</span>
                    <span>Documentation support</span>
                    <span>Finance-process coordination</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
