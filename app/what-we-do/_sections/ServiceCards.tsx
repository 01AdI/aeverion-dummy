import type { CSSProperties } from 'react';
import Link from 'next/link';

export default function ServiceCards() {
  return (
    <section className="s w" style={{ padding: '0', borderBottom: '2px solid var(--gold)' } as CSSProperties}>
      <div className="halves svc">
        <Link className="pcard" href="/residential-development">
          <div
            className="photo alt"
            style={
              {
                '--img': "url('/assets/img/service_resi.avif')",
              } as CSSProperties
            }
            aria-hidden="true"
          />
          <div className="shade" />
          <div className="in">
            <div>
              <div className="up">Residential Development</div>
            </div>
            <span style={{ fontSize: '24px', color: 'var(--gold)' } as CSSProperties}>→</span>
          </div>
        </Link>
        <Link className="pcard" href="/land">
          <div
            className="photo"
            style={
              {
                '--img': "url('/assets/img/services_land.avif')",
              } as CSSProperties
            }
            aria-hidden="true"
          />
          <div className="shade" />
          <div className="in">
            <div>
              <div className="up">Land</div>
            </div>
            <span style={{ fontSize: '24px', color: 'var(--gold)' } as CSSProperties}>→</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
