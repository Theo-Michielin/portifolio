import { icons } from '../data/icons'
import './Icon.css'

export function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={icons[name]} fillRule="evenodd" />
    </svg>
  )
}
