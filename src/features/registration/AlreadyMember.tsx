import { Link } from 'react-router-dom'
import { memberAreaContent as copy } from '../../content/memberArea'

/** Shown on /join to someone who has already joined: no second sign-up. */
export function AlreadyMember({ firstName }: { firstName: string }) {
  return (
    <section className="join" aria-labelledby="join-member-heading">
      <div className="join__frame join__welcome">
        <p className="label-caps join__eyebrow">{copy.joinEyebrow}</p>
        <h1 id="join-member-heading" className="join__title">
          {copy.joinHeading(firstName)}
        </h1>
        <p className="join__notice">{copy.joinText}</p>
        <div className="join__actions">
          <Link to={copy.path} className="join__button">
            {copy.joinButton}
          </Link>
          <Link to="/" className="join__link">
            {copy.joinHome}
          </Link>
        </div>
      </div>
    </section>
  )
}
