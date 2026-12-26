import { profile } from '../data/profile'
import './Portrait.css'

export function Portrait({ ref }) {
  return (
    <div className="portrait" ref={ref}>
      <div className="portrait__frame">
        {profile.photo ? (
          <img src={profile.photo} alt={`Foto de ${profile.name}`} />
        ) : (
          <span>Sua foto aqui</span>
        )}
      </div>
      <span className="portrait__tag" aria-hidden="true">
        eu
      </span>
    </div>
  )
}
