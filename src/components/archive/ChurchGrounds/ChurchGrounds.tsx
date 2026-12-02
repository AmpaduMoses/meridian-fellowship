import { groundsContent } from '../../../content/archive/grounds';
import './ChurchGrounds.css';

const L = groundsContent.labels;

/** Folded survey map of the church grounds (400x300 viewBox). */
export function ChurchGrounds() {
  return (
    <article className="am-paper am-grounds">
      <p className="am-grounds__caption">{groundsContent.caption}</p>
      <h2 className="am-engraved-sm am-grounds__title">{groundsContent.title}</h2>
      <svg
        viewBox="0 0 400 300"
        className="am-grounds__map"
        role="img"
        aria-label={groundsContent.ariaLabel}
      >
        <rect x="4" y="4" width="392" height="292" fill="none" className="am-grounds__line" strokeWidth="1.5" />
        <rect x="9" y="9" width="382" height="282" fill="none" className="am-grounds__line" strokeWidth="0.5" />
        <g className="am-grounds__line am-grounds__faint" fill="none" strokeDasharray="4 3">
          <rect x="60" y="62" width="170" height="150" />
          <path d="M60 112H230M60 162H230M117 62V212M174 62V212" />
          <rect x="96" y="96" width="46" height="34" />
          <rect x="150" y="150" width="60" height="26" />
        </g>
        <text x="66" y="56" fontSize="11" className="am-grounds__fill" fillOpacity="0.55">
          {L.farm}
        </text>
        <path
          d="M128 78H162V112H200V146H162V226H128V146H90V112H128Z"
          className="am-grounds__line am-grounds__church"
          strokeWidth="2"
        />
        <text x="145" y="246" fontSize="12" textAnchor="middle" className="am-grounds__fill">
          {L.church}
        </text>
        <rect x="262" y="96" width="112" height="118" fill="none" className="am-grounds__line" strokeWidth="1.5" />
        <path d="M262 136H374M262 175H374" className="am-grounds__line" strokeWidth="0.8" />
        <text x="318" y="88" fontSize="13" textAnchor="middle" className="am-grounds__red">
          {L.garden}
        </text>
        <text x="318" y="121" fontSize="11" textAnchor="middle" className="am-grounds__fill">
          {L.plots[0]}
        </text>
        <text x="318" y="160" fontSize="11" textAnchor="middle" className="am-grounds__fill">
          {L.plots[1]}
        </text>
        <text x="318" y="199" fontSize="11" textAnchor="middle" className="am-grounds__fill">
          {L.plots[2]}
        </text>
        <text x="318" y="230" fontSize="10" textAnchor="middle" className="am-grounds__fill" fillOpacity="0.7">
          {L.gardenCaption}
        </text>
        <path d="M145 226V280" className="am-grounds__line" strokeDasharray="2 3" fill="none" />
        <path d="M200 129H262" className="am-grounds__line" strokeDasharray="2 3" fill="none" />
        <g transform="translate(40 252)" className="am-grounds__line" fill="none">
          <circle r="14" />
          <path d="M0 -20V20M-20 0H20" />
          <path d="M0 -20L4 -6H-4Z" className="am-grounds__fill" />
        </g>
        <text x="40" y="226" fontSize="10" textAnchor="middle" className="am-grounds__fill">
          {L.compass}
        </text>
      </svg>
      <p className="am-grounds__text">{groundsContent.paragraph}</p>
    </article>
  );
}

export default ChurchGrounds;
