import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="bg-blue-900 py-6 text-center text-sm text-blue-100">
      © 2026 {profile.name} · Full stack developer · {profile.location}
    </footer>
  )
}