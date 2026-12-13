import Link from 'next/link';

const DEFAULT_TEXT =
  'Whether it is a land opportunity, an upcoming residential development, a strategic business priority or the need for greater alignment across an existing development, we welcome conversations with organisations that share a long-term perspective.';

type Props = { heading?: string; text?: string; href?: string; label?: string };

/** The closing dark band at the bottom of pages. Pass props only where a page needs different wording. */
export default function CtaBlock({
  heading = 'What comes next deserves a considered conversation.',
  text = DEFAULT_TEXT,
  href = '/connect',
  label = 'Connect with Aeverion',
}: Props) {
  return (
    <section className="s ink cta" data-cta>
      <div className="wrap">
        <h2 className="h2" style={{ color: '#fff' }}>
          {heading}
        </h2>
        <p style={{ maxWidth: '36em' }}>{text}</p>
        <div className="btns">
          <Link className="btn gold" href={href}>
            {label}
          </Link>
        </div>
      </div>
    </section>
  );
}
