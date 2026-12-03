import React from 'react';
import { Link } from 'react-router-dom';
import { prayerHomeCardContent } from '../../content/prayer';
import { Candle } from './Candle';
import './Prayer.css';

export function PrayerHomeCard(): React.ReactElement {
  return (
    <section className="prayer-home" aria-labelledby="prayer-home-heading">
      <div className="prayer-home__card">
        <Candle />
        <h2 id="prayer-home-heading" className="prayer-home__heading">
          {prayerHomeCardContent.heading}
        </h2>
        <p className="prayer-home__text">{prayerHomeCardContent.text}</p>
        <Link className="prayer-home__link" to={prayerHomeCardContent.href}>
          {prayerHomeCardContent.linkLabel}
        </Link>
      </div>
    </section>
  );
}

export default PrayerHomeCard;
