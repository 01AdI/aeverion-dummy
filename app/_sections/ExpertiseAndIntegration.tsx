import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function ExpertiseAndIntegration() {
  return (
    <section className="s iv ">
      <div className="wrap">
        <div className="split3">
          <div className="rv">
            <h2 className="h2 sm">Expertise where it matters. Integration where it creates value.</h2>
            <p className="lead">Our Residential Development capabilities span:</p>
          </div>
          <div className="rv">
            <div className="p-deckw" data-deckw="">
              <div className="p-deck">
                <div className="p-card">
                  <span className="n">01</span>
                  <b>Strategy &amp; Intelligence</b>
                  <p>Establishing the context for better decisions.</p>
                </div>
                <div className="p-card">
                  <span className="n">02</span>
                  <b>Product &amp; Design</b>
                  <p>Translating market understanding into product relevance.</p>
                </div>
                <div className="p-card">
                  <span className="n">03</span>
                  <b>Brand &amp; Marketing</b>
                  <p>Creating meaning and building market relevance.</p>
                </div>
                <div className="p-card">
                  <span className="n">04</span>
                  <b>Sales &amp; Distribution</b>
                  <p>Creating disciplined pathways from demand to conversion.</p>
                </div>
                <div className="p-card">
                  <span className="n">05</span>
                  <b>CRM &amp; Customer Experience</b>
                  <p>Creating continuity throughout the customer relationship.</p>
                </div>
                <div className="p-card">
                  <span className="n">06</span>
                  <b>Home Finance</b>
                  <p>Enabling a more connected path to purchase.</p>
                </div>
              </div>
              <div className="p-deckbar">
                <button type="button" data-prev="" aria-label="Previous capability">
                  ←
                </button>
                <span data-c="">1 / 6</span>
                <button type="button" data-next="" aria-label="Next capability">
                  →
                </button>
              </div>
            </div>
          </div>
          <div className="rv">
            <p style={{ marginTop: '22px', maxWidth: '36em' } as CSSProperties}>
              Individually, each capability addresses a specific development requirement.
            </p>
            <p style={{ maxWidth: '36em' } as CSSProperties}>
              Together, they create greater continuity between development intent, market response and business performance.
            </p>
            <p style={{ marginTop: '22px' } as CSSProperties}>
              <Link className="lk" href="/residential-development#capabilities">
                Explore Our Capabilities
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
