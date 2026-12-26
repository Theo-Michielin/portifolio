import { profile } from '../data/profile'
import './Portrait.css'

export function Portrait({ ref }) {
  return (
    <div className="portrait" ref={ref}>
      <div className="portrait__frame">
        <img src={profile.photo} alt={`Foto de ${profile.name}`} />
      </div>
      <span className="portrait__tag" aria-hidden="true">
        eu
      </span>
    </div>
  )
}
