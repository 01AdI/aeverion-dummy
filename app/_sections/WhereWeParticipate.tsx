import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function WhereWeParticipate() {
  return (
    <section className="s ink">
      <div className="wrap">
        <div className="rv">
          <h2 className="h2">Where we participate.</h2>
          <p className="lead">Aeverion currently operates across two complementary areas of the real estate value chain.</p>
          <div className="cards2">
            <Link className="pcard" href="/land">
              <div
                className="photo"
                style={
                  {
                    '--img': "url('/assets/img/where_we_participate_land1.jpeg')",
                  } as CSSProperties
                }
                aria-hidden="true"
              />
              <div className="shade" />
              <div className="in">
                <b>Where opportunity begins.</b>
                <p className="cd2">
                  Identifying, evaluating and enabling land opportunities through the combined lens of location, market context, development
                  potential and strategic relevance.
                </p>
                <span className="lk">Explore Land</span>
              </div>
            </Link>
            <Link className="pcard" href="/residential-development">
              <div
                className="photo alt"
                style={
                  {
                    '--img': "url('/assets/img/where_we_participate_resi.jpg')",
                  } as CSSProperties
                }
                aria-hidden="true"
              />
              <div className="shade2" />
              <div className="in">
                <b>From Design to Delivery.</b>
                <p className="cd2">
                  Working alongside developers across the development journey, connecting strategy, product, positioning, brand, marketing,
                  sales, CRM and financial enablement within one integrated perspective.
                </p>
                <span className="lk">Explore Residential Development</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
