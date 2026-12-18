import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-primary py-6 text-primary-foreground">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-sm md:flex-row">
        <div className="flex items-center gap-2 font-serif text-lg font-bold">
          <Leaf className="h-4 w-4 text-gold" />
          Aahaar Vidhi
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-primary-foreground/75">
          <Link to="/workshop" className="hover:text-gold">Workshop</Link>
          <Link to="/members" className="hover:text-gold">Members</Link>
          <Link to="/venue" className="hover:text-gold">Venue</Link>
          <Link to="/register" className="hover:text-gold">Register</Link>
        </div>

        <div className="text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} Aahaar Vidhi. All rights reserved.
        </div>
      </div>
    </footer>
  )
}