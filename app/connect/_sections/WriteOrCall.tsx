import type { CSSProperties } from 'react';

export default function WriteOrCall() {
  return (
    <section className="s iv">
      <div className="wrap">
        <div className="rv">
          <h2 className="h2">Prefer to write or call?</h2>
          <div className="clist" style={{ marginTop: '26px', maxWidth: '640px' } as CSSProperties}>
            <div className="r">
              <div className="up">Email</div>
              <div className="v">[email to be supplied]</div>
            </div>
            <div className="r">
              <div className="up">Office</div>
              <div className="v">[address to be supplied]</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
